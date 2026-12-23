import sys


# @mostrar
def mcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a
# @fin


# Cada línea de la entrada trae dos números
for linea in sys.stdin:
    if linea.strip():
        print(mcd(*map(int, linea.split())))
