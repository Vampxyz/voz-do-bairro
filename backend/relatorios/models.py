from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from ocorrencias.models import Ocorrencia


class HistoricoStatus(models.Model):
    ocorrencia = models.ForeignKey(
        Ocorrencia,
        on_delete=models.CASCADE,
        related_name="historico",
        verbose_name="Ocorrência",
    )
    status_anterior = models.CharField(
        max_length=20, blank=True, verbose_name="Status Anterior"
    )
    status_novo = models.CharField(max_length=20, verbose_name="Status Novo")
    alterado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        verbose_name="Alterado por",
    )
    observacao = models.TextField(blank=True, verbose_name="Observação")
    data_alteracao = models.DateTimeField(auto_now_add=True, verbose_name="Data")

    class Meta:
        verbose_name = "Histórico de Status"
        verbose_name_plural = "Históricos de Status"
        ordering = ["data_alteracao"]

    def __str__(self):
        return f"#{self.ocorrencia.id}: {self.status_anterior} -> {self.status_novo}"


class Avaliacao(models.Model):
    ocorrencia = models.OneToOneField(
        Ocorrencia,
        on_delete=models.CASCADE,
        related_name="avaliacao",
        verbose_name="Ocorrência",
    )
    autor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        verbose_name="Autor",
    )
    nota = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(1), MaxValueValidator(5)],
        verbose_name="Nota (1 a 5)",
    )
    comentario = models.TextField(blank=True, verbose_name="Comentário")
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = "Avaliação"
        verbose_name_plural = "Avaliações"

    def __str__(self):
        return f"Avaliação #{self.ocorrencia.id} - Nota {self.nota}"