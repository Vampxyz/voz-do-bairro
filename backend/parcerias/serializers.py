import re

from rest_framework import serializers

from .models import Parceiro


def calcular_digito_cnpj(base):
    """
    Calcula um dígito verificador do CNPJ,
    incluindo o formato alfanumérico.
    """
    pesos = (2, 3, 4, 5, 6, 7, 8, 9)

    soma = sum(
        (ord(caractere) - 48) * pesos[indice % 8]
        for indice, caractere in enumerate(reversed(base))
    )

    resto = soma % 11

    return "0" if resto < 2 else str(11 - resto)


class ParceiroSerializer(serializers.ModelSerializer):

    class Meta:
        model = Parceiro

        fields = [
            "id",
            "nome",
            "cnpj",
            "tipo",
            "area_atuacao",
            "email_contato",
            "telefone",
            "responsavel",
            "ativo",
            "criado_em",
        ]

        read_only_fields = [
            "id",
            "responsavel",
            "criado_em",
        ]

    def validate_cnpj(self, value):
        if not value:
            return None

        # Remove pontos, barras, hífens e espaços.
        cnpj = re.sub(r"[./\-\s]", "", value).upper()

        # CNPJ: 12 posições alfanuméricas e 2 dígitos numéricos.
        if not re.fullmatch(r"[A-Z0-9]{12}[0-9]{2}", cnpj):
            raise serializers.ValidationError(
                "O CNPJ deve possuir 14 posições válidas."
            )

        if len(set(cnpj)) == 1:
            raise serializers.ValidationError(
                "Informe um CNPJ válido."
            )

        primeiro_digito = calcular_digito_cnpj(cnpj[:12])

        segundo_digito = calcular_digito_cnpj(
            cnpj[:12] + primeiro_digito
        )

        digitos_calculados = primeiro_digito + segundo_digito

        if cnpj[-2:] != digitos_calculados:
            raise serializers.ValidationError(
                "Os dígitos verificadores do CNPJ são inválidos."
            )

        return cnpj

    def validate_tipo(self, value):
        request = self.context.get("request")

        if request and request.user.is_authenticated:
            usuario = request.user

            if not usuario.is_staff and usuario.perfil != value:
                raise serializers.ValidationError(
                    "O tipo de instituição deve corresponder "
                    "ao perfil do usuário responsável."
                )

        return value