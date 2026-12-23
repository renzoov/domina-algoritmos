import sys


# @mostrar
def rotar(lista, k):
    n = len(lista)
    if n == 0:
        return lista
    k = k % n
    if k == 0:
        return lista
    invertir(lista, 0, n - 1)
    invertir(lista, 0, k - 1)
    invertir(lista, k, n - 1)
    return lista


def invertir(lista, desde, hasta):
    while desde < hasta:
        lista[desde], lista[hasta] = lista[hasta], lista[desde]
        desde += 1
        hasta -= 1
# @fin


# Cada línea trae cuántos lugares se rota y, después, la lista
for linea in sys.stdin:
    k, *lista = map(int, linea.split())
    print(*rotar(lista, k))
