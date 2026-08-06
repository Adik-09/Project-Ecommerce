from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from django.db import transaction
from django.shortcuts import get_object_or_404
from .models import Order
from .serializers import OrderSerializer
from accounts.models import Address
from products.models import Product


class PlaceOrderView(APIView):
    """
    Beginner-friendly APIView to place a new order (1-Click Instant Ordering).
    Takes 'product_id', 'quantity', and 'address_id'.
    Requires user authentication and a valid delivery address.
    """
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        address_id = request.data.get('address_id')
        if not address_id:
            return Response({'error': 'Please select a delivery address.'}, status=status.HTTP_400_BAD_REQUEST)

        address = get_object_or_404(Address, id=address_id, user=request.user)
        product_id = request.data.get('product_id')
        quantity = int(request.data.get('quantity', 1))

        if not product_id:
            return Response({'error': 'Product ID is required.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            with transaction.atomic():
                product = get_object_or_404(Product, id=product_id)
                if product.stock < quantity:
                    raise ValueError(f"Insufficient stock for product '{product.name}'. Available: {product.stock}, Requested: {quantity}.")

                product.stock -= quantity
                product.save()

                total_price = product.price * quantity

                order = Order.objects.create(
                    user=request.user,
                    address=address,
                    product=product,
                    quantity=quantity,
                    total_price=total_price,
                    status='Pending'
                )

                serializer = OrderSerializer(order, context={'request': request})
                return Response({
                    'message': 'Order placed successfully.',
                    'order': serializer.data
                }, status=status.HTTP_201_CREATED)

        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

class OrderListView(APIView):
    """
    Beginner-friendly APIView to list all orders for the authenticated user.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(user=request.user).order_by('-created_at')
        serializer = OrderSerializer(orders, many=True, context={'request': request})
        return Response(serializer.data, status=status.HTTP_200_OK)

class OrderDetailView(APIView):
    """
    Beginner-friendly APIView to retrieve a single order by ID for the authenticated user.
    """
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, pk):
        try:
            order = Order.objects.get(pk=pk, user=request.user)
            serializer = OrderSerializer(order, context={'request': request})
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Order.DoesNotExist:
            return Response({'detail': 'Order not found.'}, status=status.HTTP_404_NOT_FOUND)
