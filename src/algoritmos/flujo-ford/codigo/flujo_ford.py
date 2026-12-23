# @mostrar
from math import inf


def flujo_maximo(cabe, inicio, fin):
    resto = [fila[:] for fila in cabe]          # lo que aún cabe en cada sentido

    def empuja(nodo, agua, vistos):
        if nodo == fin:
            return agua
        vistos.add(nodo)
        for v, hueco in enumerate(resto[nodo]):
            if hueco > 0 and v not in vistos:
                pasa = empuja(v, min(agua, hueco), vistos)
                if pasa > 0:
                    resto[nodo][v] -= pasa
                    resto[v][nodo] += pasa      # se podrá devolver
                    return pasa
        return 0

    total = 0
    while pasa := empuja(inicio, inf, set()):
        total += pasa
    return total
# @fin

g = [[0, 3, 3, 0], [0, 0, 3, 3], [0, 0, 0, 3], [0, 0, 0, 0]]
print(flujo_maximo(g, 0, 3))
