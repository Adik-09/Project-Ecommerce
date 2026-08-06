from rest_framework import serializers
from .models import Order
from products.serializers import ProductSerializer
from accounts.serializers import AddressSerializer

class OrderSerializer(serializers.ModelSerializer):

    product = ProductSerializer(read_only=True)
    address = AddressSerializer(read_only=True)
    item_count = serializers.ReadOnlyField()

    class Meta:
        model = Order
        fields = ('id', 'user', 'address', 'product', 'quantity', 'total_price', 'status', 'created_at', 'item_count')
        read_only_fields = ('id', 'user', 'total_price', 'status', 'created_at', 'item_count')
