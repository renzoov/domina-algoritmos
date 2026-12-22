import sys
# @mostrar
from bisect import bisect_left


def buscar(lista, objetivo):
    i = bisect_left(lista, objetivo)
    return i if i < len(lista) and lista[i] == objetivo else -1
# @fin


# Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
for linea in sys.stdin:
    if linea.strip():
        objetivo, *lista = map(int, linea.split())
        print(buscar(lista, objetivo))
