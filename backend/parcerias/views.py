from django.db.models import Q

from rest_framework import status, viewsets
from rest_framework.response import Response

from .models import Parceiro
from .serializers import ParceiroSerializer
from .permissions import IsResponsavelOuStaff


class ParceiroViewSet(viewsets.ModelViewSet):
    """
    API para gerenciamento de empresas, órgãos públicos
    e associações de moradores.
    """

    serializer_class = ParceiroSerializer
    permission_classes = [IsResponsavelOuStaff]

    def get_queryset(self):
        usuario = self.request.user

        queryset = Parceiro.objects.select_related("responsavel")

        # Administradores podem consultar todos os registros.
        if usuario.is_staff:
            return queryset.all().order_by("nome")

        # Usuários autenticados consultam parceiros ativos
        # e também seus próprios registros inativos.
        return queryset.filter(
            Q(ativo=True) | Q(responsavel=usuario)
        ).distinct().order_by("nome")

    def perform_create(self, serializer):
        # O usuário autenticado será o responsável pelo cadastro.
        serializer.save(responsavel=self.request.user)

    def destroy(self, request, *args, **kwargs):
        """
        Desativa o parceiro sem excluir definitivamente
        o registro do banco de dados.
        """
        parceiro = self.get_object()

        parceiro.ativo = False
        parceiro.save(update_fields=["ativo"])

        return Response(status=status.HTTP_204_NO_CONTENT)
