from django.shortcuts import render
from rest_framework import generics ,permissions
from .serializers import RegisterSerializer , user_serializer
from django.contrib.auth.models import User
from rest_framework.response import Response
from rest_framework.views import APIView

# Create your views here.
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer
    
class UserView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        users = User.objects.all()
        serializer = user_serializer(users, many=True)
        return Response(serializer.data)       
