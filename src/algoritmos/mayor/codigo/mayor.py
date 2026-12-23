import sys


# @mostrar
def mayor(lista):
    candidato = lista[0]
    for numero in lista:
        if numero > candidato:
            candidato = numero
    return candidato
# @fin


# Cada línea de la entrada trae una lista
for linea in sys.stdin:
    if linea.strip():
        print(mayor([int(n) for n in linea.split()]))
