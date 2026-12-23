import sys


# @mostrar
def invertir(lista):
    izquierda = 0
    derecha = len(lista) - 1
    while izquierda < derecha:
        lista[izquierda], lista[derecha] = lista[derecha], lista[izquierda]
        izquierda += 1
        derecha -= 1
    return lista
# @fin


# Cada línea de la entrada trae una lista
for linea in sys.stdin:
    if linea.strip():
        print(*invertir([int(n) for n in linea.split()]))
