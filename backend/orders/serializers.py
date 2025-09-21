from rest_framework import serializers
from .models import Order


class OrderCreateSerializer(serializers.ModelSerializer):
    file = serializers.FileField()

    class Meta:
        model = Order
        fields = ("file",)

    def validate_file(self, value):
        if not value.name.endswith(".csv"):
            raise serializers.ValidationError("Only CSV files are allowed.")
        return value


class OrderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ("id", "user", "file", "status", "result", "created_at", "updated_at")
