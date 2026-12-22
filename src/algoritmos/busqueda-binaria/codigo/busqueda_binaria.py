import sys


# @mostrar
def busqueda_binaria(lista, objetivo):
    izquierda, derecha = 0, len(lista) - 1  # @paso inicio
    while izquierda <= derecha:
        medio = (izquierda + derecha) // 2  # @paso medio
        if lista[medio] == objetivo:  # @paso comparar
            return medio  # @paso encontrado
        if lista[medio] < objetivo:
            izquierda = medio + 1  # @paso subir
        else:
            derecha = medio - 1  # @paso bajar
    return -1  # @paso noesta
# @fin


# Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
for linea in sys.stdin:
    if linea.strip():
        objetivo, *lista = map(int, linea.split())
        print(busqueda_binaria(lista, objetivo))
