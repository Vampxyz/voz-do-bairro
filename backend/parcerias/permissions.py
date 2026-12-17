from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsResponsavelOuStaff(BasePermission):
    """
    Exige autenticação.
    Consultas são permitidas a usuários autenticados.
    Alterações somente pelo responsável ou administrador.
    """

    def has_permission(self, request, view):
        return bool(
            request.user and request.user.is_authenticated
        )

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True

        return (
            request.user.is_staff
            or obj.responsavel_id == request.user.id
        )