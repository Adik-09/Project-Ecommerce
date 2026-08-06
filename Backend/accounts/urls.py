from django.urls import path
from .views import (
    LoginView,
    LogoutView,
    CurrentUserView,
    ProfileView,
    AddressListCreateView,
    AddressDetailView,
    AddressSetDefaultView
)

address_urlpatterns = [
    path('', AddressListCreateView.as_view(), name='address-list-create'),
    path('<int:pk>/', AddressDetailView.as_view(), name='address-detail'),
    path('<int:pk>/set-default/', AddressSetDefaultView.as_view(), name='address-set-default'),
]

urlpatterns = [
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('me/', CurrentUserView.as_view(), name='current_user'),
    path('profile/', ProfileView.as_view(), name='profile'),
    path('addresses/', AddressListCreateView.as_view(), name='account-address-list-create'),
    path('addresses/<int:pk>/', AddressDetailView.as_view(), name='account-address-detail'),
    path('addresses/<int:pk>/set-default/', AddressSetDefaultView.as_view(), name='account-address-set-default'),
]

