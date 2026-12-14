from rest_framework import viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import (
    AllowAny,
    BasePermission,
    IsAuthenticated,
    SAFE_METHODS,
)

from .models import Bairro, Categoria, Ocorrencia

from .serializers import (
    BairroSerializer,
    CategoriaSerializer,
    OcorrenciaSerializer,
)


class IsAuthorOrStaffOrReadOnly(BasePermission):
    """
    Todos os usuários autenticados podem visualizar ocorrências.
    Somente o autor ou um administrador pode modificá-las.
    """

    message = "Você não tem permissão para modificar esta ocorrência."

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True

        return (
            request.user.is_staff
            or obj.autor_id == request.user.pk
        )


class BairroViewSet(viewsets.ReadOnlyModelViewSet):
    """Consulta e listagem de bairros."""

    queryset = Bairro.objects.all()
    serializer_class = BairroSerializer
    permission_classes = [AllowAny]


class CategoriaViewSet(viewsets.ReadOnlyModelViewSet):
    """Consulta e listagem de categorias."""

    queryset = Categoria.objects.all()
    serializer_class = CategoriaSerializer
    permission_classes = [AllowAny]


class OcorrenciaViewSet(viewsets.ModelViewSet):
    """CRUD e filtros das ocorrências urbanas."""

    serializer_class = OcorrenciaSerializer
    permission_classes = [
    IsAuthenticated,
    IsAuthorOrStaffOrReadOnly,
]

    def get_queryset(self):

        queryset = Ocorrencia.objects.select_related(
            "autor",
            "categoria",
            "bairro",
        ).all()

        filtros = {
            "bairro": "bairro_id",
            "categoria": "categoria_id",
        }

        for parametro, campo in filtros.items():

            valor = self.request.query_params.get(parametro)

            if valor:
                try:
                    identificador = int(valor)
                except ValueError:
                    raise ValidationError({
                        parametro: "Informe um identificador numérico."
                    })

                queryset = queryset.filter(
                    **{campo: identificador}
                )

        status = self.request.query_params.get("status")

        if status:
            status_validos = dict(Ocorrencia.Status.choices)

            if status not in status_validos:
                raise ValidationError({
                    "status": "Informe um status válido."
                })

            queryset = queryset.filter(status=status)

        return queryset

    def perform_create(self, serializer):
        serializer.save(autor=self.request.user)
