# @mostrar
def kruskal(n, aristas):
    jefe = list(range(n))                   # unión-búsqueda: cada nodo, su propio jefe

    def busca(x):
        while jefe[x] != x:
            jefe[x] = jefe[jefe[x]]         # acorta el camino
            x = jefe[x]
        return x

    elegidas = []
    for a, b, precio in sorted(aristas, key=lambda x: x[2]):    # de barata a cara
        ra, rb = busca(a), busca(b)
        if ra != rb:                        # une dos grupos distintos
            jefe[ra] = rb
            elegidas.append(precio)
    return elegidas
# @fin

a = [(0, 1, 6), (0, 2, 5), (1, 2, 2), (1, 3, 7), (2, 3, 8), (2, 4, 9), (3, 4, 3), (3, 5, 4), (4, 5, 1)]
print(*kruskal(6, a))
