from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status
from decimal import Decimal
from .models import Item, InventoryLog


class InventoryTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user1 = User.objects.create_user(username='user1', password='passuser1')
        self.user2 = User.objects.create_user(username='user2', password='passuser2')

        self.client.force_authenticate(user=self.user1)

    def test_create_item_and_inventory_log(self):
        payload = {
            'name': 'Jasmine Rice',
            'quantity': '5.00',
            'unit': 'kg',
            'threshold': '2.00',
            'category': 'Grains'
        }
        response = self.client.post('/api/items/', payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['name'], 'Jasmine Rice')
        self.assertEqual(response.data['status'], 'well_stocked')
        self.assertEqual(response.data['status_color'], 'green')

        # Check InventoryLog was created
        log = InventoryLog.objects.filter(item__id=response.data['id']).first()
        self.assertIsNotNone(log)
        self.assertEqual(log.action_type, 'created')
        self.assertEqual(log.new_quantity, Decimal('5.00'))

    def test_user_isolation(self):
        # User 1 creates an item
        item1 = Item.objects.create(
            name='User1 Secret Spices',
            quantity=Decimal('3.00'),
            unit='bottles',
            threshold=Decimal('1.00'),
            category='Spices',
            owner=self.user1
        )

        # User 2 logs in and lists items
        client2 = APIClient()
        client2.force_authenticate(user=self.user2)
        res2 = client2.get('/api/items/')
        self.assertEqual(res2.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res2.data), 0)

        # User 2 attempts to retrieve User 1's item
        res_get = client2.get(f'/api/items/{item1.id}/')
        self.assertEqual(res_get.status_code, status.HTTP_404_NOT_FOUND)

        # User 2 attempts to delete User 1's item
        res_del = client2.delete(f'/api/items/{item1.id}/')
        self.assertEqual(res_del.status_code, status.HTTP_404_NOT_FOUND)

    def test_increase_and_decrease_quantity(self):
        item = Item.objects.create(
            name='Rolled Oats',
            quantity=Decimal('2.00'),
            unit='boxes',
            threshold=Decimal('2.00'),
            category='Grains',
            owner=self.user1
        )
        # Threshold: 2, Current: 2 => low_stock (yellow)
        self.assertEqual(item.status, 'low_stock')

        # Increase by 1
        res_inc = self.client.post(f'/api/items/{item.id}/increase/', {'amount': 1})
        self.assertEqual(res_inc.status_code, status.HTTP_200_OK)
        self.assertEqual(Decimal(str(res_inc.data['quantity'])), Decimal('3.00'))
        self.assertEqual(res_inc.data['status'], 'well_stocked')

        # Decrease by 2 (3 -> 1) => low_stock
        res_dec1 = self.client.post(f'/api/items/{item.id}/decrease/', {'amount': 2})
        self.assertEqual(res_dec1.status_code, status.HTTP_200_OK)
        self.assertEqual(Decimal(str(res_dec1.data['quantity'])), Decimal('1.00'))
        self.assertEqual(res_dec1.data['status'], 'low_stock')

        # Decrease by 5 (1 - 5 clamped to 0) => empty
        res_dec2 = self.client.post(f'/api/items/{item.id}/decrease/', {'amount': 5})
        self.assertEqual(res_dec2.status_code, status.HTTP_200_OK)
        self.assertEqual(Decimal(str(res_dec2.data['quantity'])), Decimal('0.00'))
        self.assertEqual(res_dec2.data['status'], 'empty')

    def test_low_stock_radar_and_stats(self):
        # 1 well-stocked
        Item.objects.create(name='Coffee', quantity=Decimal('5.00'), threshold=Decimal('2.00'), unit='bottles', category='Beverages', owner=self.user1)
        # 1 low-stock
        Item.objects.create(name='Salt', quantity=Decimal('1.00'), threshold=Decimal('2.00'), unit='kg', category='Spices', owner=self.user1)
        # 1 empty
        Item.objects.create(name='Olive Oil', quantity=Decimal('0.00'), threshold=Decimal('1.00'), unit='bottles', category='Household', owner=self.user1)

        # Low stock radar should return 2 items (Salt and Olive Oil)
        res_low = self.client.get('/api/items/low-stock/')
        self.assertEqual(res_low.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res_low.data), 2)
        # First item should be empty one
        self.assertEqual(res_low.data[0]['name'], 'Olive Oil')

        # Stats endpoint
        res_stats = self.client.get('/api/items/stats/')
        self.assertEqual(res_stats.status_code, status.HTTP_200_OK)
        self.assertEqual(res_stats.data['total_items'], 3)
        self.assertEqual(res_stats.data['well_stocked'], 1)
        self.assertEqual(res_stats.data['running_low'], 1)
        self.assertEqual(res_stats.data['empty'], 1)
        self.assertGreater(res_stats.data['health_score'], 0)

    def test_seed_pantry_endpoint(self):
        res_seed = self.client.post('/api/seed/')
        self.assertEqual(res_seed.status_code, status.HTTP_201_CREATED)
        self.assertGreater(len(res_seed.data['items']), 5)
        
        # Verify items exist for user1
        count = Item.objects.filter(owner=self.user1).count()
        self.assertGreaterEqual(count, 5)
