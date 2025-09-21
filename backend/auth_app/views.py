from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import RegisterSerializer, CustomTokenObtainPairSerializer
from drf_spectacular.utils import extend_schema, OpenApiExample


class RegisterView(APIView):
    @extend_schema(
        request=RegisterSerializer,
        responses={
            201: {"type": "object", "properties": {"message": {"type": "string"}}},
            400: {"type": "object", "properties": {"error": {"type": "object"}}},
        },
        examples=[
            OpenApiExample(
                "Successful registration",
                value={"message": "User registered successfully"},
                response_only=True,
                status_codes=["201"],
            ),
            OpenApiExample(
                "Validation error",
                value={"password": ["Passwords must match."]},
                response_only=True,
                status_codes=["400"],
            ),
        ],
        description="Register a new user with username, email, password, and password confirmation.",
    )
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "User registered successfully"},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer
