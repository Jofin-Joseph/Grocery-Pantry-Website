from rest_framework import serializers
from .models import Item, InventoryLog
from django.utils.timesince import timesince
from django.utils import timezone
from decimal import Decimal


class ItemSerializer(serializers.ModelSerializer):
    status = serializers.ReadOnlyField()
    status_label = serializers.ReadOnlyField()
    status_color = serializers.ReadOnlyField()
    fill_percentage = serializers.ReadOnlyField()
    owner_username = serializers.ReadOnlyField(source='owner.username')

    class Meta:
        model = Item
        fields = [
            'id',
            'name',
            'quantity',
            'unit',
            'threshold',
            'category',
            'status',
            'status_label',
            'status_color',
            'fill_percentage',
            'owner',
            'owner_username',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['id', 'owner', 'created_at', 'updated_at']

    def validate_quantity(self, value):
        if value < 0:
            raise serializers.ValidationError("Quantity cannot be negative.")
        return value

    def validate_threshold(self, value):
        if value < 0:
            raise serializers.ValidationError("Threshold cannot be negative.")
        return value

    def create(self, validated_data):
        request = self.context.get('request')
        validated_data['owner'] = request.user
        item = Item.objects.create(**validated_data)

        # Create initial inventory log
        InventoryLog.objects.create(
            item=item,
            item_name=item.name,
            change=item.quantity,
            previous_quantity=Decimal('0.00'),
            new_quantity=item.quantity,
            action_type='created',
            unit=item.unit,
            owner=request.user
        )
        return item

    def update(self, instance, validated_data):
        prev_qty = instance.quantity
        prev_name = instance.name
        prev_unit = instance.unit

        new_qty = validated_data.get('quantity', prev_qty)
        
        instance.name = validated_data.get('name', instance.name)
        instance.quantity = new_qty
        instance.unit = validated_data.get('unit', instance.unit)
        instance.threshold = validated_data.get('threshold', instance.threshold)
        instance.category = validated_data.get('category', instance.category)
        instance.save()

        # If quantity changed, create an inventory log
        if prev_qty != new_qty:
            diff = new_qty - prev_qty
            action = 'increase' if diff > 0 else 'decrease'
            InventoryLog.objects.create(
                item=instance,
                item_name=instance.name,
                change=diff,
                previous_quantity=prev_qty,
                new_quantity=new_qty,
                action_type=action,
                unit=instance.unit,
                owner=instance.owner
            )

        return instance


class InventoryLogSerializer(serializers.ModelSerializer):
    relative_time = serializers.SerializerMethodField()

    class Meta:
        model = InventoryLog
        fields = [
            'id',
            'item',
            'item_name',
            'change',
            'previous_quantity',
            'new_quantity',
            'action_type',
            'unit',
            'created_at',
            'relative_time'
        ]
        read_only_fields = ['id', 'created_at', 'relative_time']

    def get_relative_time(self, obj):
        now = timezone.now()
        diff = now - obj.created_at
        if diff.total_seconds() < 60:
            return "Just now"
        return f"{timesince(obj.created_at, now)} ago"
