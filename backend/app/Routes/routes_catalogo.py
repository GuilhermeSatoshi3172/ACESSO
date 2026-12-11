from flask import Blueprint

from backend.app.Services import lojas
from ._http import executar


catalogo_bp = Blueprint("catalogo", __name__)
categorias_bp = Blueprint("categorias", __name__)


@catalogo_bp.get("")
def listar_catalogo():
    return executar(lojas.listar_catalogo_publico)


@categorias_bp.get("")
def listar_categorias():
    return executar(lojas.listar_categorias_publicas)