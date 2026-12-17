from datetime import date

from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from usuarios.models import Usuario
from .models import Parceiro


class ParceiroAPITests(APITestCase):

    def setUp(self):
        self.url = reverse("parceiro-list")

        self.responsavel = Usuario.objects.create_user(
            username="responsavel-teste",
            email="responsavel@example.com",
            password="SenhaTeste#2026",
            cpf="12345678901",
            nome_completo="Responsavel Teste",
            data_de_nascimento=date(1990, 1, 1),
            telefone="81999990001",
            perfil=Usuario.Perfil.EMPRESA_PRIVADA,
        )

        self.outro_usuario = Usuario.objects.create_user(
            username="outro-usuario",
            email="outro@example.com",
            password="SenhaTeste#2026",
            cpf="12345678902",
            nome_completo="Outro Usuario",
            data_de_nascimento=date(1992, 2, 2),
            telefone="81999990002",
            perfil=Usuario.Perfil.EMPRESA_PRIVADA,
        )

    def dados_empresa(self):
        return {
            "nome": "Empresa Teste Automatizado",
            "tipo": "EMPRESA_PRIVADA",
            "area_atuacao": "Manutencao urbana",
            "email_contato": "empresa@example.com",
            "telefone": "81999990003",
        }

    def test_usuario_nao_autenticado_nao_pode_listar(self):
        response = self.client.get(self.url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED
        )

    def test_responsavel_pode_cadastrar_empresa(self):
        self.client.force_authenticate(user=self.responsavel)

        response = self.client.post(
            self.url,
            self.dados_empresa(),
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            response.data["responsavel"],
            self.responsavel.id
        )

    def test_usuario_pode_cadastrar_cnpj_valido(self):
        self.client.force_authenticate(user=self.responsavel)

        dados = self.dados_empresa()
        dados["cnpj"] = "11222333000181"

        response = self.client.post(
            self.url,
            dados,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            response.data["cnpj"],
            "11222333000181"
        )

    def test_cnpj_invalido_deve_ser_rejeitado(self):
        self.client.force_authenticate(user=self.responsavel)

        dados = self.dados_empresa()
        dados["cnpj"] = "11222333000180"

        response = self.client.post(
            self.url,
            dados,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_usuario_nao_pode_cadastrar_tipo_diferente_do_perfil(self):
        self.client.force_authenticate(user=self.responsavel)

        dados = self.dados_empresa()
        dados["tipo"] = "ORGAO_PUBLICO"

        response = self.client.post(
            self.url,
            dados,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST
        )

    def test_outro_usuario_nao_pode_editar_parceiro(self):
        parceiro = Parceiro.objects.create(
            nome="Empresa do Responsavel",
            tipo=Parceiro.Tipo.EMPRESA_PRIVADA,
            area_atuacao="Servicos",
            email_contato="parceiro@example.com",
            responsavel=self.responsavel,
        )

        self.client.force_authenticate(user=self.outro_usuario)

        response = self.client.patch(
            reverse("parceiro-detail", kwargs={"pk": parceiro.id}),
            {"nome": "Alteracao indevida"},
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN
        )

    def test_responsavel_pode_desativar_parceiro(self):
        parceiro = Parceiro.objects.create(
            nome="Empresa para Desativacao",
            tipo=Parceiro.Tipo.EMPRESA_PRIVADA,
            area_atuacao="Servicos",
            email_contato="desativacao@example.com",
            responsavel=self.responsavel,
        )

        self.client.force_authenticate(user=self.responsavel)

        response = self.client.delete(
            reverse("parceiro-detail", kwargs={"pk": parceiro.id})
        )

        parceiro.refresh_from_db()

        self.assertEqual(
            response.status_code,
            status.HTTP_204_NO_CONTENT
        )

        self.assertFalse(parceiro.ativo)

    def test_orgao_publico_pode_cadastrar_orgao_publico(self):
        usuario = Usuario.objects.create_user(
            username="usuario-orgao-teste",
            email="orgao.teste@example.com",
            password="SenhaTeste#2026",
            cpf="12345678903",
            nome_completo="Usuario Orgao Teste",
            data_de_nascimento=date(1990, 1, 1),
            telefone="81999990003",
            perfil=Usuario.Perfil.ORGAO_PUBLICO,
        )

        self.client.force_authenticate(user=usuario)

        dados = self.dados_empresa()
        dados.update({
            "nome": "Orgao Publico Teste",
            "tipo": "ORGAO_PUBLICO",
            "email_contato": "contato.orgao@example.com",
        })

        response = self.client.post(
            self.url,
            dados,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            response.data["tipo"],
            "ORGAO_PUBLICO"
        )

        self.assertEqual(
            response.data["responsavel"],
            usuario.id
        )

    def test_associacao_pode_cadastrar_associacao(self):
        usuario = Usuario.objects.create_user(
            username="usuario-associacao-teste",
            email="associacao.teste@example.com",
            password="SenhaTeste#2026",
            cpf="12345678904",
            nome_completo="Usuario Associacao Teste",
            data_de_nascimento=date(1990, 1, 1),
            telefone="81999990004",
            perfil=Usuario.Perfil.ASSOCIACAO,
        )

        self.client.force_authenticate(user=usuario)

        dados = self.dados_empresa()
        dados.update({
            "nome": "Associacao de Moradores Teste",
            "tipo": "ASSOCIACAO",
            "email_contato": "contato.associacao@example.com",
        })

        response = self.client.post(
            self.url,
            dados,
            format="json"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED
        )

        self.assertEqual(
            response.data["tipo"],
            "ASSOCIACAO"
        )

        self.assertEqual(
            response.data["responsavel"],
            usuario.id
        )