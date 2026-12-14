from django.contrib import admin

from .models import Bairro, Categoria, Ocorrencia


@admin.register(Bairro)
class BairroAdmin(admin.ModelAdmin):
    list_display = ("id", "nome", "cidade", "estado")
    search_fields = ("nome", "cidade")
    list_filter = ("cidade", "estado")
    ordering = ("cidade", "nome")


@admin.register(Categoria)
class CategoriaAdmin(admin.ModelAdmin):
    list_display = ("id", "nome")
    search_fields = ("nome", "descricao")
    ordering = ("nome",)


@admin.register(Ocorrencia)
class OcorrenciaAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "titulo",
        "categoria",
        "bairro",
        "status",
        "autor",
        "criado_em",
    )

    list_filter = ("status", "categoria", "bairro")
    search_fields = ("titulo", "descricao")
    readonly_fields = ("criado_em", "atualizado_em")
    ordering = ("-criado_em",)

