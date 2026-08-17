from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator
from decimal import Decimal


class Item(models.Model):
    CATEGORY_CHOICES = [
        ('Grains', 'Grains'),
        ('Snacks', 'Snacks'),
        ('Beverages', 'Beverages'),
        ('Spices', 'Spices'),
        ('Canned Food', 'Canned Food'),
        ('Household', 'Household'),
        ('Other', 'Other'),
    ]

    UNIT_CHOICES = [
        ('kg', 'kg'),
        ('g', 'g'),
        ('litre', 'litre'),
        ('ml', 'ml'),
        ('packets', 'packets'),
        ('pieces', 'pieces'),
        ('boxes', 'boxes'),
        ('bottles', 'bottles'),
    ]

    name = models.CharField(max_length=120)
    quantity = models.DecimalField(
        max_digits=10, 
        decimal_places=2, 
        default=Decimal('0.00'),
        validators=[MinValueValidator(Decimal('0.00'))]
    )
    unit = models.CharField(max_length=20, choices=UNIT_CHOICES, default='pieces')
    threshold = models.DecimalField(
        max_digits=10, 
        decimal_places=2, 
        default=Decimal('1.00'),
        validators=[MinValueValidator(Decimal('0.00'))]
    )
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='Other')
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='items')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return f"{self.name} ({self.quantity} {self.unit})"

    @property
    def status(self):
        """
        GREEN: quantity > threshold
        YELLOW: quantity > 0 AND quantity <= threshold
        RED: quantity == 0
        """
        if self.quantity == 0:
            return 'empty'
        elif self.quantity <= self.threshold:
            return 'low_stock'
        else:
            return 'well_stocked'

    @property
    def status_label(self):
        mapping = {
            'empty': 'Empty',
            'low_stock': 'Running Low',
            'well_stocked': 'Well Stocked'
        }
        return mapping.get(self.status, 'Unknown')

    @property
    def status_color(self):
        mapping = {
            'empty': 'red',
            'low_stock': 'yellow',
            'well_stocked': 'green'
        }
        return mapping.get(self.status, 'green')

    @property
    def fill_percentage(self):
        """Calculates quantity relative to 2x threshold for a visual indicator, clamped between 0 and 100"""
        if self.threshold <= 0:
            return 100 if self.quantity > 0 else 0
        target = self.threshold * Decimal('2.0')
        pct = (self.quantity / target) * Decimal('100.0')
        return float(min(Decimal('100.0'), max(Decimal('0.0'), pct)))


class InventoryLog(models.Model):
    ACTION_CHOICES = [
        ('created', 'Created'),
        ('increase', 'Increase'),
        ('decrease', 'Decrease'),
        ('update', 'Updated'),
        ('deleted', 'Deleted'),
        ('restocked', 'Restocked'),
    ]

    item = models.ForeignKey(
        Item, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True, 
        related_name='logs'
    )
    item_name = models.CharField(max_length=120)
    change = models.DecimalField(max_digits=10, decimal_places=2)
    previous_quantity = models.DecimalField(max_digits=10, decimal_places=2)
    new_quantity = models.DecimalField(max_digits=10, decimal_places=2)
    action_type = models.CharField(max_length=20, choices=ACTION_CHOICES, default='update')
    unit = models.CharField(max_length=20, default='pieces')
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='inventory_logs')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.item_name}: {self.previous_quantity} -> {self.new_quantity} {self.unit} ({self.created_at})"
