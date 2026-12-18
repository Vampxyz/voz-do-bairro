
from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import CadastroUsuarioView

urlpatterns = [
    # Cadastro de usuários
    path(
        "cadastro/",
        CadastroUsuarioView.as_view(),
        name="cadastro-usuario"
    ),

    # Login com CPF e senha
    path(
        "login/",
        TokenObtainPairView.as_view(),
        name="login"
    ),

    # Renovação do Access Token
    path(
        "token/refresh/",
        TokenRefreshView.as_view(),
        name="token-refresh"
    ),
]
