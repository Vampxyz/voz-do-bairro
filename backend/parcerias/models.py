from django.conf import settings
from django.db import models


class Parceiro(models.Model):
    class Tipo(models.TextChoices):
        ORGAO_PUBLICO = "ORGAO_PUBLICO", "Órgão Público"
        EMPRESA_PRIVADA = "EMPRESA_PRIVADA", "Empresa Privada"
        ASSOCIACAO = "ASSOCIACAO", "Associação de Moradores"

    nome = models.CharField(max_length=200, verbose_name="Nome da Instituição")
    cnpj = models.CharField(
        max_length=14, unique=True, null=True, blank=True, verbose_name="CNPJ"
    )
    tipo = models.CharField(
        max_length=20, choices=Tipo.choices, verbose_name="Tipo de Parceiro"
    )
    area_atuacao = models.CharField(max_length=150, verbose_name="Área de Atuação")
    email_contato = models.EmailField(verbose_name="E-mail de Contato")
    telefone = models.CharField(max_length=15, blank=True, verbose_name="Telefone")
    responsavel = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="parcerias_gerenciadas",
        verbose_name="Usuário Responsável",
    )
    ativo = models.BooleanField(default=True, verbose_name="Ativo")
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Parceiro"
        verbose_name_plural = "Parceiros"
        ordering = ["nome"]

    def __str__(self):
        return f"{self.nome} ({self.get_tipo_display()})"