# @mostrar
from bisect import bisect_left

personas = [("Lima", 35), ("Quito", 28), ("Lima", 52), ("Bogota", 40),
            ("Lima", 30), ("Quito", 33), ("Lima", 19), ("Bogota", 25)]
indice = sorted((ciudad, edad, fila) for fila, (ciudad, edad) in enumerate(personas))


def busca(ciudad, desde, hasta):
    i = bisect_left(indice, (ciudad, desde, -1))        # salta al primero que puede valer
    filas, miradas = [], 0
    for c, edad, fila in indice[i:]:
        miradas += 1
        if c != ciudad or edad > hasta:                 # todo lo demás ya queda fuera
            break
        filas.append(fila)
    return filas, miradas
# @fin

filas, miradas = busca("Lima", 30, 40)
print(*filas)
print(miradas)
