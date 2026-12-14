from django.contrib.auth.models import AbstractUser
from django.db import models


class Usuario(AbstractUser):

    class Perfil(models.TextChoices):
        MORADOR = "MORADOR", "Morador"
        ASSOCIACAO = "ASSOCIACAO", "Associação de Moradores"
        ORGAO_PUBLICO = "ORGAO_PUBLICO", "Órgão Público"
        EMPRESA_PRIVADA = "EMPRESA_PRIVADA", "Empresa Privada"

    nome_completo = models.CharField(
        max_length=255,
        blank=False,
        verbose_name="Nome Completo"
    )

    email = models.EmailField(
        blank=False,
        verbose_name="E-mail",
        unique=True
    )

    cpf = models.CharField(
        max_length=11,
        blank=False,
        verbose_name="CPF",
        unique=True
    )

    data_de_nascimento = models.DateField(
        blank=False,
        verbose_name="Data de Nascimento"
    )

    telefone = models.CharField(
        max_length=15,
        blank=False,
        verbose_name="Telefone"
    )

    perfil = models.CharField(
        max_length=20,
        choices=Perfil.choices,
        default=Perfil.MORADOR,
        verbose_name="Perfil"
    )

    aceitou_termos = models.BooleanField(
        default=False,
        blank=False,
        verbose_name="Aceitou os Termos"
    )

    USERNAME_FIELD = "email"

    REQUIRED_FIELDS = [
        "username",
        "nome_completo",
        "cpf",
        "data_de_nascimento"
    ]

    class Meta:
        verbose_name = "Usuario"
        verbose_name_plural = "Usuarios"
        ordering = ["id"]

    def __str__(self):
        return f"{self.nome_completo} ({self.get_perfil_display()})"