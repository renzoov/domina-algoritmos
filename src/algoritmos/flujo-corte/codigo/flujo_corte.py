# @mostrar
def corte(cabe, inicio, fin):
    n = len(cabe)
    resto = [fila[:] for fila in cabe]

    def empuja(nodo, vistos):                   # manda un litro, si hay camino
        vistos.add(nodo)
        if nodo == fin:
            return True
        for v in range(n):
            if resto[nodo][v] > 0 and v not in vistos and empuja(v, vistos):
                resto[nodo][v] -= 1
                resto[v][nodo] += 1
                return True
        return False

    lado = set()
    while empuja(inicio, lado):
        lado = set()
    # en lado quedan los nodos a los que aún se llega desde el inicio
    return [f"{a}-{b}" for a in range(n) for b in range(n)
            if cabe[a][b] > 0 and a in lado and b not in lado]
# @fin

g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]]
print(*corte(g, 0, 5))
