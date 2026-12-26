# @mostrar
from math import sqrt


def parecido(a, b):                             # 1: mismos gustos; 0: nada en común
    juntos = sum(x * y for x, y in zip(a, b))
    return juntos / sqrt(sum(x * x for x in a) * sum(y * y for y in b))


def recomienda(notas, yo):
    otro = max((u for u in range(len(notas)) if u != yo), key=lambda u: parecido(notas[yo], notas[u]))
    nuevas = [p for p, nota in enumerate(notas[yo]) if nota == 0]       # las que no he visto
    return otro, max(nuevas, key=lambda p: notas[otro][p])
# @fin

notas = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]]
otro, pelicula = recomienda(notas, 0)
print(otro, int(parecido(notas[0], notas[otro]) * 100), pelicula)
