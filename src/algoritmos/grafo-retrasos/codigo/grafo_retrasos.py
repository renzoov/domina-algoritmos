# @mostrar
def llega_a_todos(n, cables, origen):
    tiempo = [float("inf")] * n
    tiempo[origen] = 0
    faltan = set(range(n))
    while faltan:
        u = min(faltan, key=lambda v: tiempo[v])    # el que antes lo recibe
        faltan.remove(u)
        for a, b, tarda in cables:
            if a == u:
                tiempo[b] = min(tiempo[b], tiempo[u] + tarda)
    peor = max(tiempo)
    return -1 if peor == float("inf") else peor     # inf: a alguno no le llega
# @fin

print(llega_a_todos(4, [(0, 1, 1), (0, 2, 4), (1, 2, 2), (1, 3, 6), (2, 3, 1)], 0))
