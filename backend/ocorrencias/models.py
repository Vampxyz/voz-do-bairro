from django.conf import settings
from django.db import models


class Bairro(models.Model):
    nome = models.CharField(max_length=120, verbose_name="Nome do Bairro")
    cidade = models.CharField(max_length=120, default="Recife", verbose_name="Cidade")
    estado = models.CharField(max_length=2, default="PE", verbose_name="UF")

    class Meta:
        verbose_name = "Bairro"
        verbose_name_plural = "Bairros"
        unique_together = ("nome", "cidade")  # Evita bairro duplicado na mesma cidade
        ordering = ["cidade", "nome"]

    def __str__(self):
        return f"{self.nome} - {self.cidade}/{self.estado}"


class Categoria(models.Model):
    nome = models.CharField(max_length=100, unique=True, verbose_name="Categoria")
    descricao = models.TextField(blank=True, verbose_name="Descrição")

    class Meta:
        verbose_name = "Categoria"
        verbose_name_plural = "Categorias"
        ordering = ["nome"]

    def __str__(self):
        return self.nome


class Ocorrencia(models.Model):
    class Status(models.TextChoices):
        PENDENTE = "PENDENTE", "Pendente"
        VALIDADO = "VALIDADO", "Validado"
        ENCAMINHADO = "ENCAMINHADO", "Encaminhado"
        EM_ANDAMENTO = "EM_ANDAMENTO", "Em Andamento"
        RESOLVIDO = "RESOLVIDO", "Resolvido"
        REJEITADO = "REJEITADO", "Rejeitado"

    autor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="ocorrencias",
        verbose_name="Autor",
    )
    categoria = models.ForeignKey(
        Categoria,
        on_delete=models.PROTECT,
        related_name="ocorrencias",
        verbose_name="Categoria",
    )
    bairro = models.ForeignKey(
        Bairro,
        on_delete=models.PROTECT,
        related_name="ocorrencias",
        verbose_name="Bairro",
    )
    titulo = models.CharField(max_length=150, verbose_name="Título")
    descricao = models.TextField(verbose_name="Descrição")
    endereco_referencia = models.CharField(
        max_length=255, blank=True, verbose_name="Ponto de Referência"
    )
    latitude = models.DecimalField(
        max_digits=9, decimal_places=6, null=True, blank=True
    )
    longitude = models.DecimalField(
        max_digits=9, decimal_places=6, null=True, blank=True
    )
    foto_url = models.URLField(blank=True, verbose_name="URL da Foto")
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.PENDENTE,
        verbose_name="Status",
    )
    criado_em = models.DateTimeField(auto_now_add=True, verbose_name="Criado em")
    atualizado_em = models.DateTimeField(auto_now=True, verbose_name="Atualizado em")

    class Meta:
        verbose_name = "Ocorrência"
        verbose_name_plural = "Ocorrências"
        ordering = ["-criado_em"]  # Mais recentes primeiro

    def __str__(self):
        return f"#{self.id} - {self.titulo} ({self.get_status_display()})"