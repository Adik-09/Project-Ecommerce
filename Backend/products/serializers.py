from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    description = serializers.ReadOnlyField()  # Alias for desc

    class Meta:
        model = Product
        fields = ('id', 'name', 'desc', 'description', 'price', 'stock', 'image', 'image_url')

    def get_image_url(self, obj):
        if obj.image and hasattr(obj.image, 'url'):
            return obj.image.url
        return None

