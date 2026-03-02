from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Staff


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = get_user_model()
        fields = ["id", "username", "email", "first_name", "last_name"]


class StaffSerializer(serializers.ModelSerializer):
    user = UserSerializer()

    class Meta:
        model = Staff
        fields = ["id", "user", "position", "phone", "created_at"]


class SignupSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=200)
    phone = serializers.CharField(max_length=20)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def create(self, validated_data):
        User = get_user_model()
        email = validated_data["email"].strip().lower()
        name = validated_data["name"].strip()
        # split name into first/last
        parts = [p for p in name.split(" ") if p]
        first_name = parts[0] if parts else ""
        last_name = " ".join(parts[1:]) if len(parts) > 1 else ""
        user = User.objects.create_user(
            username=email,
            email=email,
            password=validated_data["password"],
            first_name=first_name,
            last_name=last_name,
        )
        Staff.objects.create(user=user, phone=validated_data["phone"], position="")
        return user
