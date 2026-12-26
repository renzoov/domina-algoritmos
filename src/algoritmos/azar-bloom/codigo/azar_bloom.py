# @mostrar
from math import ceil, log


def medidas(elementos, error):
    bits = ceil(elementos * log(1 / error) / log(2) ** 2)
    funciones = round(bits / elementos * log(2))
    return bits, funciones


def casillas(h1, h2, bits, funciones):          # dos hashes bastan: los demás salen de ellos
    return [(h1 + i * h2) % bits for i in range(funciones)]
# @fin

print(*medidas(1000, 0.01))
print(*medidas(1000, 0.001))
print(*casillas(5, 7, 20, 4))
