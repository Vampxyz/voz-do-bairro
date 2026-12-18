
from datetime import date

from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import Usuario


class CadastroUsuarioSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    class Meta:
        model = Usuario
        fields = [
            "id",
            "nome_completo",
            "email",
            "cpf",
            "data_de_nascimento",
            "telefone",
            "perfil",
            "aceitou_termos",
            "password",
        ]
        read_only_fields = ["id"]

    def validate_cpf(self, value):
        cpf = "".join(filter(str.isdigit, value))

        if len(cpf) != 11 or cpf == cpf[0] * 11:
            raise serializers.ValidationError("CPF inválido.")

        for tamanho in (9, 10):
            soma = sum(
                int(cpf[i]) * ((tamanho + 1) - i)
                for i in range(tamanho)
            )
            digito = (soma * 10 % 11) % 10

            if digito != int(cpf[tamanho]):
                raise serializers.ValidationError("CPF inválido.")

        return cpf

    def validate_data_de_nascimento(self, value):
        hoje = date.today()
        idade = hoje.year - value.year

        if (hoje.month, hoje.day) < (value.month, value.day):
            idade -= 1

        if idade < 18:
            raise serializers.ValidationError(
                "É necessário ter pelo menos 18 anos."
            )

        return value

    def validate_aceitou_termos(self, value):
        if value is not True:
            raise serializers.ValidationError(
                "É necessário aceitar os termos de uso."
            )

        return value

    def create(self, validated_data):
        password = validated_data.pop("password")

        usuario = Usuario(**validated_data)

        # O username herdado será preenchido com o CPF.
        usuario.username = usuario.cpf

        usuario.set_password(password)
        usuario.save()

        return usuario

class UsuarioMeSerializer(serializers.ModelSerializer):

    class Meta:
        model = Usuario
        fields = [
            "id",
            "nome_completo",
            "email",
            "cpf",
            "data_de_nascimento",
            "telefone",
            "perfil",
        ]
        read_only_fields = fields

