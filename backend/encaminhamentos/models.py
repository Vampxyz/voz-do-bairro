from django.conf import settings
from django.db import models
from ocorrencias.models import Ocorrencia
from parcerias.models import Parceiro


class Encaminhamento(models.Model):
    ocorrencia = models.ForeignKey(
        Ocorrencia,
        on_delete=models.CASCADE,
        related_name="encaminhamentos",
        verbose_name="Ocorrência",
    )
    parceiro = models.ForeignKey(
        Parceiro,
        on_delete=models.PROTECT,
        related_name="encaminhamentos",
        verbose_name="Órgão / Empresa Responsável",
    )
    encaminhado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="encaminhamentos_feitos",
        verbose_name="Encaminhado por",
    )
    prazo_estimado = models.DateField(
        null=True, blank=True, verbose_name="Prazo Estimado"
    )
    observacoes = models.TextField(blank=True, verbose_name="Observações")
    comprovacao_foto_url = models.URLField(
        blank=True, verbose_name="Foto de Comprovação"
    )
    criado_em = models.DateTimeField(auto_now_add=True, verbose_name="Encaminhado em")
    concluido_em = models.DateTimeField(
        null=True, blank=True, verbose_name="Concluído em"
    )

    class Meta:
        verbose_name = "Encaminhamento"
        verbose_name_plural = "Encaminhamentos"
        ordering = ["-criado_em"]

    def __str__(self):
        return f"Ocorrência #{self.ocorrencia.id} -> {self.parceiro.nome}"