from django.contrib import admin
from .models import Item, InventoryLog


@admin.register(Item)
class ItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'quantity', 'unit', 'threshold', 'category', 'status_display', 'owner', 'updated_at')
    list_filter = ('category', 'unit', 'owner')
    search_fields = ('name', 'owner__username')
    readonly_fields = ('created_at', 'updated_at')

    def status_display(self, obj):
        return f"{obj.status_label} ({obj.status})"
    status_display.short_description = 'Status'


@admin.register(InventoryLog)
class InventoryLogAdmin(admin.ModelAdmin):
    list_display = ('item_name', 'action_type', 'change', 'previous_quantity', 'new_quantity', 'unit', 'owner', 'created_at')
    list_filter = ('action_type', 'owner', 'created_at')
    search_fields = ('item_name', 'owner__username')
    readonly_fields = ('created_at',)
