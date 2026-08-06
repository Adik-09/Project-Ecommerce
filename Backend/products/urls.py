from django.urls import path
from .views import ProductListView, ProductDetailView, RelatedProductListView

urlpatterns = [
    path('', ProductListView.as_view(), name='product-list'),
    path('<int:pk>/', ProductDetailView.as_view(), name='product-detail'),
    path('<int:pk>/related/', RelatedProductListView.as_view(), name='product-related'),
]
