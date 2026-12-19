from rest_framework import serializers

from .models import Bairro, Categoria, Ocorrencia


class BairroSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bairro
        fields = [
            "id",
            "nome",
            "cidade",
            "estado",
        ]


class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = [
            "id",
            "nome",
            "descricao",
        ]


class OcorrenciaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ocorrencia
        fields = [
            "id",
            "autor",
            "categoria",
            "bairro",
            "titulo",
            "descricao",
            "endereco_referencia",
            "latitude",
            "longitude",
            "foto_url",
            "status",
            "criado_em",
            "atualizado_em",
        ]

        read_only_fields = [
            "id",
            "autor",
            "status",
            "criado_em",
            "atualizado_em",
            "foto_url",
        ]
