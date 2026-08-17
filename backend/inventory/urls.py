from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ItemViewSet, ActivityListView, SeedPantryView

router = DefaultRouter()
router.register(r'items', ItemViewSet, basename='item')

urlpatterns = [
    path('activity/', ActivityListView.as_view(), name='activity-list'),
    path('seed/', SeedPantryView.as_view(), name='seed-pantry'),
    path('', include(router.urls)),
]
