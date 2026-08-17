"""
URL configuration for zwat_backend project.
"""
from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

def api_root(request):
    return JsonResponse({
        "status": "online",
        "message": "Zwat Backend API is running!",
        "frontend": "http://localhost:5173",
        "endpoints": {
            "admin": "/admin/",
            "auth": "/api/auth/",
            "inventory": "/api/items/",
            "activity": "/api/activity/",
            "seed": "/api/seed/"
        }
    })

urlpatterns = [
    path('', api_root, name='api-root'),
    path('admin/', admin.site.urls),
    path('api/auth/', include('authentication.urls')),
    path('api/', include('inventory.urls')),
]
