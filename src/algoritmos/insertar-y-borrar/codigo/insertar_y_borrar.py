import sys


# @mostrar
def insertar(lista, cantidad, posicion, valor):
    for i in range(cantidad, posicion, -1):
        lista[i] = lista[i - 1]
    lista[posicion] = valor
    return lista


def borrar(lista, cantidad, posicion):
    for i in range(posicion, cantidad - 1):
        lista[i] = lista[i + 1]
    return lista
# @fin


# Cada línea trae «insertar posición valor lista» o «borrar posición lista»
for linea in sys.stdin:
    orden, *resto = linea.split()
    posicion, *numeros = map(int, resto)
    if orden == "insertar":
        valor, *lista = numeros
        print(*insertar(lista + [0], len(lista), posicion, valor))
    else:
        print(*borrar(numeros, len(numeros), posicion)[:-1])
