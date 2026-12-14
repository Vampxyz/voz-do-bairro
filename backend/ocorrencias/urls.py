from rest_framework.routers import DefaultRouter

from .views import (
    BairroViewSet,
    CategoriaViewSet,
    OcorrenciaViewSet,
)


router = DefaultRouter()

router.register("bairros", BairroViewSet, basename="bairro")
router.register("categorias", CategoriaViewSet, basename="categoria")
router.register("ocorrencias", OcorrenciaViewSet, basename="ocorrencia")


urlpatterns = router.urls
