from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from inventory.models import Item, InventoryLog
from decimal import Decimal


class Command(BaseCommand):
    help = 'Seeds sample smart pantry inventory data for testing'

    def add_arguments(self, parser):
        parser.add_argument(
            '--username',
            type=str,
            help='Username to seed data for (defaults to first user or creates demo_user)',
            default=None
        )

    def handle(self, *args, **options):
        username = options['username']
        if username:
            user = User.objects.filter(username=username).first()
            if not user:
                user = User.objects.create_user(username=username, email=f"{username}@zwat.app", password="password123")
                self.stdout.write(self.style.SUCCESS(f"Created user: {username} (password: password123)"))
        else:
            user = User.objects.first()
            if not user:
                user = User.objects.create_user(username="demo_user", email="demo@zwat.app", password="password123")
                self.stdout.write(self.style.SUCCESS("Created demo user: demo_user (password: password123)"))

        self.stdout.write(f"Seeding pantry items for user: {user.username}...")

        sample_items = [
            # Well Stocked
            {'name': 'Daawat Aged Basmati Rice', 'quantity': Decimal('5.00'), 'unit': 'kg', 'threshold': Decimal('2.00'), 'category': 'Grains'},
            {'name': 'Aashirvaad Sharbati Atta', 'quantity': Decimal('5.00'), 'unit': 'kg', 'threshold': Decimal('2.00'), 'category': 'Grains'},
            {'name': 'Organic Unpolished Toor Dal', 'quantity': Decimal('2.00'), 'unit': 'kg', 'threshold': Decimal('1.00'), 'category': 'Grains'},
            {'name': 'Vedic Gir Cow A2 Bilona Ghee', 'quantity': Decimal('1.00'), 'unit': 'bottles', 'threshold': Decimal('0.50'), 'category': 'Household'},
            {'name': 'Salem Golden Turmeric Powder', 'quantity': Decimal('350.00'), 'unit': 'g', 'threshold': Decimal('100.00'), 'category': 'Spices'},
            {'name': 'Tata Tea Gold Royal Assam', 'quantity': Decimal('500.00'), 'unit': 'g', 'threshold': Decimal('150.00'), 'category': 'Beverages'},
            {'name': 'Royal Kaju Katli Mithai', 'quantity': Decimal('4.00'), 'unit': 'boxes', 'threshold': Decimal('1.00'), 'category': 'Snacks'},
            
            # Running Low
            {'name': 'Kashmiri Degi Mirch', 'quantity': Decimal('40.00'), 'unit': 'g', 'threshold': Decimal('100.00'), 'category': 'Spices'},
            {'name': 'Whole Cumin Seeds (Jeera)', 'quantity': Decimal('50.00'), 'unit': 'g', 'threshold': Decimal('100.00'), 'category': 'Spices'},
            {'name': 'Cold Pressed Mustard Oil', 'quantity': Decimal('0.50'), 'unit': 'litre', 'threshold': Decimal('1.00'), 'category': 'Household'},
            {'name': 'Penne Pasta', 'quantity': Decimal('1.00'), 'unit': 'packets', 'threshold': Decimal('2.00'), 'category': 'Grains'},

            # Empty
            {'name': 'Organic Raw Cane Sugar', 'quantity': Decimal('0.00'), 'unit': 'kg', 'threshold': Decimal('1.00'), 'category': 'Other'},
            {'name': 'Kashmiri Mogra Saffron (Kesar)', 'quantity': Decimal('0.00'), 'unit': 'g', 'threshold': Decimal('1.00'), 'category': 'Spices'},
        ]

        count = 0
        for item_data in sample_items:
            existing = Item.objects.filter(owner=user, name=item_data['name']).first()
            if not existing:
                item = Item.objects.create(
                    owner=user,
                    name=item_data['name'],
                    quantity=item_data['quantity'],
                    unit=item_data['unit'],
                    threshold=item_data['threshold'],
                    category=item_data['category']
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
                count += 1

        self.stdout.write(self.style.SUCCESS(f"Successfully seeded {count} items for {user.username}!"))
