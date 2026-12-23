import sys


# @mostrar
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
# @fin


# Cada línea de la entrada trae un número
for linea in sys.stdin:
    if linea.strip():
        print(factorial(int(linea)))
