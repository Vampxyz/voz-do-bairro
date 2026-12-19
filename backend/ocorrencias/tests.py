from datetime import date

from django.contrib.auth import get_user_model
from django.urls import reverse

from rest_framework import status
from rest_framework.test import APITestCase

from .models import Bairro, Categoria, Ocorrencia


Usuario = get_user_model()


class OcorrenciaAPITests(APITestCase):

    SENHA_TESTE = "SenhaTeste123!"

    def criar_usuario(self, username, email, cpf, is_staff=False):
        return Usuario.objects.create_user(
            username=username,
            email=email,
            password=self.SENHA_TESTE,
            nome_completo=f"Usuario {username}",
            cpf=cpf,
            data_de_nascimento=date(1990, 1, 1),
            telefone="81999999999",
            is_staff=is_staff,
        )

    def setUp(self):
        self.autor = self.criar_usuario(
            "autor",
            "autor@example.com",
            "11111111111",
        )

        self.outro_usuario = self.criar_usuario(
            "outro",
            "outro@example.com",
            "22222222222",
        )

        self.administrador = self.criar_usuario(
            "administrador",
            "admin@example.com",
            "33333333333",
            is_staff=True,
        )

        self.bairro = Bairro.objects.create(
            nome="Boa Viagem",
            cidade="Recife",
            estado="PE",
        )

        self.outro_bairro = Bairro.objects.create(
            nome="Casa Forte",
            cidade="Recife",
            estado="PE",
        )

        self.categoria = Categoria.objects.create(
            nome="Iluminacao",
            descricao="Problemas de iluminacao publica.",
        )

        self.outra_categoria = Categoria.objects.create(
            nome="Pavimentacao",
            descricao="Problemas nas vias publicas.",
        )

        self.ocorrencia = Ocorrencia.objects.create(
            autor=self.autor,
            categoria=self.categoria,
            bairro=self.bairro,
            titulo="Poste sem iluminacao",
            descricao="Poste com lampada queimada.",
            status=Ocorrencia.Status.PENDENTE,
        )

        self.outra_ocorrencia = Ocorrencia.objects.create(
            autor=self.outro_usuario,
            categoria=self.outra_categoria,
            bairro=self.outro_bairro,
            titulo="Buraco na rua",
            descricao="Buraco causando dificuldades no transito.",
            status=Ocorrencia.Status.RESOLVIDO,
        )

        self.bairros_url = reverse("bairro-list")
        self.categorias_url = reverse("categoria-list")
        self.ocorrencias_url = reverse("ocorrencia-list")

        self.ocorrencia_url = reverse(
            "ocorrencia-detail",
            kwargs={"pk": self.ocorrencia.pk},
        )

    # -----------------------------------------
    # TESTES DE BAIRROS E CATEGORIAS
    # -----------------------------------------

    def test_consultar_bairros_sem_autenticacao(self):
        response = self.client.get(self.bairros_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_consultar_categorias_sem_autenticacao(self):
        response = self.client.get(self.categorias_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

   
    # -----------------------------------------
    # TESTES DE AUTENTICACAO
    # -----------------------------------------

    def test_ocorrencias_exigem_autenticacao(self):
        response = self.client.get(self.ocorrencias_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_401_UNAUTHORIZED,
        )

    def test_obter_tokens_jwt_com_cpf_e_senha(self):
        response = self.client.post(
            reverse("token_obtain_pair"),
            {
                "cpf": self.autor.cpf,
                "password": self.SENHA_TESTE,
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    def test_renovar_access_token(self):
        login = self.client.post(
            reverse("token_obtain_pair"),
            {
                "cpf": self.autor.cpf,
                "password": self.SENHA_TESTE,
            },
            format="json",
        )

        self.assertEqual(login.status_code, status.HTTP_200_OK)

        refresh_token = login.data["refresh"]

        response = self.client.post(
            reverse("token_refresh"),
            {"refresh": refresh_token},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)

    # -----------------------------------------
    # TESTES DE CONSULTA
    # -----------------------------------------

    def test_usuario_autenticado_pode_listar_ocorrencias(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.get(self.ocorrencias_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

    def test_outro_usuario_pode_visualizar_ocorrencia(self):
        self.client.force_authenticate(user=self.outro_usuario)

        response = self.client.get(self.ocorrencia_url)

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    # -----------------------------------------
    # TESTES DE CADASTRO
    # -----------------------------------------

    def test_cadastrar_ocorrencia_autenticada(self):
        self.client.force_authenticate(user=self.autor)

        dados = {
            "categoria": self.categoria.pk,
            "bairro": self.bairro.pk,
            "titulo": "Nova ocorrencia",
            "descricao": "Descricao da nova ocorrencia.",
            "endereco_referencia": "Rua de teste",
        }

        response = self.client.post(
            self.ocorrencias_url,
            dados,
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["autor"], self.autor.pk)
        self.assertEqual(
            response.data["status"],
            Ocorrencia.Status.PENDENTE,
        )

    # -----------------------------------------
    # TESTES DE FILTROS
    # -----------------------------------------

    def test_filtrar_ocorrencias_por_bairro(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.get(
            self.ocorrencias_url,
            {"bairro": self.bairro.pk},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        ids = {item["id"] for item in response.data}

        self.assertEqual(ids, {self.ocorrencia.pk})

    def test_filtrar_ocorrencias_por_categoria(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.get(
            self.ocorrencias_url,
            {"categoria": self.categoria.pk},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        ids = {item["id"] for item in response.data}

        self.assertEqual(ids, {self.ocorrencia.pk})

    def test_filtrar_ocorrencias_por_status(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.get(
            self.ocorrencias_url,
            {"status": "PENDENTE"},
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        ids = {item["id"] for item in response.data}

        self.assertEqual(ids, {self.ocorrencia.pk})

    def test_rejeitar_filtro_com_identificador_invalido(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.get(
            self.ocorrencias_url,
            {"bairro": "abc"},
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )

    def test_rejeitar_status_invalido(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.get(
            self.ocorrencias_url,
            {"status": "INVALIDO"},
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )

    # -----------------------------------------
    # TESTES DE ATUALIZACAO
    # -----------------------------------------

    def test_autor_pode_atualizar_com_patch(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.patch(
            self.ocorrencia_url,
            {"descricao": "Descricao atualizada."},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.ocorrencia.refresh_from_db()

        self.assertEqual(
            self.ocorrencia.descricao,
            "Descricao atualizada.",
        )

    def test_autor_pode_atualizar_com_put(self):
        self.client.force_authenticate(user=self.autor)

        dados = {
            "categoria": self.categoria.pk,
            "bairro": self.bairro.pk,
            "titulo": "Ocorrencia atualizada por PUT",
            "descricao": "Descricao substituida.",
            "endereco_referencia": "Novo endereco",
            "latitude": None,
            "longitude": None,
        }

        response = self.client.put(
            self.ocorrencia_url,
            dados,
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.ocorrencia.refresh_from_db()

        self.assertEqual(
            self.ocorrencia.titulo,
            "Ocorrencia atualizada por PUT",
        )

    def test_status_nao_pode_ser_alterado_pelo_serializer(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.patch(
            self.ocorrencia_url,
            {"status": "RESOLVIDO"},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.ocorrencia.refresh_from_db()

        self.assertEqual(
            self.ocorrencia.status,
            Ocorrencia.Status.PENDENTE,
        )

    # -----------------------------------------
    # TESTES DE PERMISSOES
    # -----------------------------------------

    def test_outro_usuario_nao_pode_atualizar_ocorrencia(self):
        self.client.force_authenticate(user=self.outro_usuario)

        response = self.client.patch(
            self.ocorrencia_url,
            {"descricao": "Tentativa nao autorizada."},
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

    def test_outro_usuario_nao_pode_excluir_ocorrencia(self):
        self.client.force_authenticate(user=self.outro_usuario)

        response = self.client.delete(self.ocorrencia_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

        self.assertTrue(
            Ocorrencia.objects.filter(pk=self.ocorrencia.pk).exists()
        )

    def test_administrador_pode_atualizar_ocorrencia_de_outro_usuario(self):
        self.client.force_authenticate(user=self.administrador)

        response = self.client.patch(
            reverse(
                "ocorrencia-detail",
                kwargs={"pk": self.outra_ocorrencia.pk},
            ),
            {"descricao": "Atualizada pelo administrador."},
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    # -----------------------------------------
    # TESTES DE EXCLUSAO
    # -----------------------------------------

    def test_autor_pode_excluir_propria_ocorrencia(self):
        self.client.force_authenticate(user=self.autor)

        response = self.client.delete(self.ocorrencia_url)

        self.assertEqual(
            response.status_code,
            status.HTTP_204_NO_CONTENT,
        )

        self.assertFalse(
            Ocorrencia.objects.filter(pk=self.ocorrencia.pk).exists()
        )

