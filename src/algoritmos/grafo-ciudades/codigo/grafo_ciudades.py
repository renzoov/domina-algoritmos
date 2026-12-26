# @mostrar
def grupos(n, cables):
    jefe = list(range(n))                   # cada una manda en su grupo

    def raiz(v):
        while jefe[v] != v:
            jefe[v] = jefe[jefe[v]]         # de paso, acorta el camino
            v = jefe[v]
        return v
    cuantos = n
    for a, b in cables:
        a, b = raiz(a), raiz(b)
        if a != b:                          # une dos grupos distintos
            jefe[a] = b
            cuantos -= 1
    return cuantos


def mover(n, cables):
    return grupos(n, cables) - 1 if len(cables) >= n - 1 else -1
# @fin

cables = [(0, 1), (1, 2), (0, 2), (3, 4)]
print(grupos(5, cables), mover(5, cables))
