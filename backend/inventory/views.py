from rest_framework import viewsets, generics, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.db.models import Q, F
from decimal import Decimal

from .models import Item, InventoryLog
from .serializers import ItemSerializer, InventoryLogSerializer


class ItemViewSet(viewsets.ModelViewSet):
    serializer_class = ItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        queryset = Item.objects.filter(owner=user)

        # Search by name
        search = self.request.query_params.get('search', '').strip()
        if search:
            queryset = queryset.filter(name__icontains=search)

        # Filter by category
        category = self.request.query_params.get('category', '').strip()
        if category and category.lower() != 'all':
            queryset = queryset.filter(category__iexact=category)

        # Filter by status
        status_filter = self.request.query_params.get('status', '').strip().lower()
        if status_filter == 'empty':
            queryset = queryset.filter(quantity=0)
        elif status_filter in ['running_low', 'low_stock', 'low']:
            queryset = queryset.filter(quantity__gt=0, quantity__lte=F('threshold'))
        elif status_filter in ['well_stocked', 'stocked']:
            queryset = queryset.filter(quantity__gt=F('threshold'))

        return queryset

    def perform_destroy(self, instance):
        # Create log of deletion
        InventoryLog.objects.create(
            item=None,
            item_name=instance.name,
            change=-instance.quantity,
            previous_quantity=instance.quantity,
            new_quantity=Decimal('0.00'),
            action_type='deleted',
            unit=instance.unit,
            owner=self.request.user
        )
        instance.delete()

    @action(detail=True, methods=['post'], url_path='increase')
    def increase_quantity(self, request, pk=None):
        item = self.get_object()
        amount_raw = request.data.get('amount', 1)
        try:
            amount = Decimal(str(amount_raw))
            if amount <= 0:
                amount = Decimal('1.00')
        except Exception:
            amount = Decimal('1.00')

        prev_qty = item.quantity
        new_qty = prev_qty + amount
        item.quantity = new_qty
        item.save()

        # Create log
        InventoryLog.objects.create(
            item=item,
            item_name=item.name,
            change=amount,
            previous_quantity=prev_qty,
            new_quantity=new_qty,
            action_type='increase',
            unit=item.unit,
            owner=request.user
        )

        serializer = self.get_serializer(item)
        return Response(serializer.data)

    @action(detail=True, methods=['post'], url_path='decrease')
    def decrease_quantity(self, request, pk=None):
        item = self.get_object()
        amount_raw = request.data.get('amount', 1)
        try:
            amount = Decimal(str(amount_raw))
            if amount <= 0:
                amount = Decimal('1.00')
        except Exception:
            amount = Decimal('1.00')

        prev_qty = item.quantity
        new_qty = max(Decimal('0.00'), prev_qty - amount)
        actual_change = new_qty - prev_qty

        if actual_change == 0 and prev_qty == 0:
            # Already zero
            serializer = self.get_serializer(item)
            return Response(serializer.data)

        item.quantity = new_qty
        item.save()

        # Create log
        InventoryLog.objects.create(
            item=item,
            item_name=item.name,
            change=actual_change,
            previous_quantity=prev_qty,
            new_quantity=new_qty,
            action_type='decrease',
            unit=item.unit,
            owner=request.user
        )

        serializer = self.get_serializer(item)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], url_path='low-stock')
    def low_stock(self, request):
        user = request.user
        # Items where quantity <= threshold
        items = Item.objects.filter(owner=user, quantity__lte=F('threshold'))
        
        # Sort items: empty first (qty == 0), then ascending by quantity
        sorted_items = sorted(
            items, 
            key=lambda x: (0 if x.quantity == 0 else 1, x.quantity / (x.threshold if x.threshold > 0 else 1))
        )
        serializer = self.get_serializer(sorted_items, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'], url_path='stats')
    def stats(self, request):
        user = request.user
        items = Item.objects.filter(owner=user)
        total = items.count()

        empty_count = 0
        running_low_count = 0
        well_stocked_count = 0

        for item in items:
            if item.quantity == 0:
                empty_count += 1
            elif item.quantity <= item.threshold:
                running_low_count += 1
            else:
                well_stocked_count += 1

        # Pantry Health Score (0 - 100)
        # Based on percentage of items adequately stocked (well_stocked) with partial credit for running_low
        if total == 0:
            health_score = 100
            rating = "Pantry Ready"
        else:
            # Percentage of items adequately stocked
            raw_score = ((well_stocked_count * 1.0) + (running_low_count * 0.35)) / total * 100
            health_score = int(round(raw_score))
            health_score = max(0, min(100, health_score))

            if health_score >= 85:
                rating = "Excellent"
            elif health_score >= 70:
                rating = "Good"
            elif health_score >= 50:
                rating = "Fair"
            else:
                rating = "Needs Attention"

        return Response({
            'total_items': total,
            'well_stocked': well_stocked_count,
            'running_low': running_low_count,
            'empty': empty_count,
            'health_score': health_score,
            'rating': rating,
        })


class ActivityListView(generics.ListAPIView):
    serializer_class = InventoryLogSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        queryset = InventoryLog.objects.filter(owner=user).order_by('-created_at')
        
        item_id = self.request.query_params.get('item_id')
        if item_id:
            queryset = queryset.filter(item_id=item_id)
            
        action_type = self.request.query_params.get('action')
        if action_type:
            queryset = queryset.filter(action_type=action_type)

        return queryset[:100]


class SeedPantryView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        user = request.user
        
        # Sample pantry dataset with Indian groceries & staples to demonstrate all 3 stock states
        sample_items = [
            # Well Stocked (quantity > threshold)
            {
                'name': 'Daawat Aged Basmati Rice',
                'quantity': Decimal('5.00'),
                'unit': 'kg',
                'threshold': Decimal('2.00'),
                'category': 'Grains',
            },
            {
                'name': 'Aashirvaad Sharbati Atta',
                'quantity': Decimal('5.00'),
                'unit': 'kg',
                'threshold': Decimal('2.00'),
                'category': 'Grains',
            },
            {
                'name': 'Organic Unpolished Toor Dal',
                'quantity': Decimal('2.00'),
                'unit': 'kg',
                'threshold': Decimal('1.00'),
                'category': 'Grains',
            },
            {
                'name': 'Vedic Gir Cow A2 Bilona Ghee',
                'quantity': Decimal('1.00'),
                'unit': 'bottles',
                'threshold': Decimal('0.50'),
                'category': 'Household',
            },
            {
                'name': 'Salem Golden Turmeric Powder',
                'quantity': Decimal('350.00'),
                'unit': 'g',
                'threshold': Decimal('100.00'),
                'category': 'Spices',
            },
            {
                'name': 'Tata Tea Gold Royal Assam',
                'quantity': Decimal('500.00'),
                'unit': 'g',
                'threshold': Decimal('150.00'),
                'category': 'Beverages',
            },
            {
                'name': 'Royal Kaju Katli Mithai',
                'quantity': Decimal('4.00'),
                'unit': 'boxes',
                'threshold': Decimal('1.00'),
                'category': 'Snacks',
            },
            
            # Running Low (0 < quantity <= threshold)
            {
                'name': 'Kashmiri Degi Mirch',
                'quantity': Decimal('40.00'),
                'unit': 'g',
                'threshold': Decimal('100.00'),
                'category': 'Spices',
            },
            {
                'name': 'Whole Cumin Seeds (Jeera)',
                'quantity': Decimal('50.00'),
                'unit': 'g',
                'threshold': Decimal('100.00'),
                'category': 'Spices',
            },
            {
                'name': 'Cold Pressed Mustard Oil',
                'quantity': Decimal('0.50'),
                'unit': 'litre',
                'threshold': Decimal('1.00'),
                'category': 'Household',
            },
            {
                'name': 'Penne Pasta',
                'quantity': Decimal('1.00'),
                'unit': 'packets',
                'threshold': Decimal('2.00'),
                'category': 'Grains',
            },

            # Empty (quantity == 0)
            {
                'name': 'Organic Raw Cane Sugar',
                'quantity': Decimal('0.00'),
                'unit': 'kg',
                'threshold': Decimal('1.00'),
                'category': 'Other',
            },
            {
                'name': 'Kashmiri Mogra Saffron (Kesar)',
                'quantity': Decimal('0.00'),
                'unit': 'g',
                'threshold': Decimal('1.00'),
                'category': 'Spices',
            },
        ]

        created_items = []
        for data in sample_items:
            # Check if item with this name already exists for user
            existing = Item.objects.filter(owner=user, name=data['name']).first()
            if not existing:
                item = Item.objects.create(
                    owner=user,
                    name=data['name'],
                    quantity=data['quantity'],
                    unit=data['unit'],
                    threshold=data['threshold'],
                    category=data['category']
                )
                InventoryLog.objects.create(
                    item=item,
                    item_name=item.name,
                    change=item.quantity,
                    previous_quantity=Decimal('0.00'),
                    new_quantity=item.quantity,
                    action_type='created',
                    unit=item.unit,
                    owner=user
                )
                created_items.append(item)

        serializer = ItemSerializer(created_items, many=True)
        return Response({
            'message': f'Successfully seeded {len(created_items)} demo items for {user.username}!',
            'items': serializer.data
        }, status=status.HTTP_201_CREATED)
