from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Order
from .serializers import OrderCreateSerializer, OrderSerializer
from .tasks import process_csv_task


class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.action == "create":
            return OrderCreateSerializer
        return OrderSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = Order.objects.create(
            user=request.user, file=serializer.validated_data["file"], status="PENDING"
        )
        process_csv_task.delay(order.id)
        return Response(
            {"message": "Order created and processing started"},
            status=status.HTTP_201_CREATED,
        )

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)
