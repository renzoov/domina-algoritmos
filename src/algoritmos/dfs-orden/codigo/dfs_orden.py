# @mostrar
def dfs(red, inicio):
    orden = []
    vistos = set()

    def baja(nodo):
        vistos.add(nodo)
        orden.append(nodo)
        for v in red[nodo]:
            if v not in vistos:
                baja(v)                     # hasta el fondo, antes de mirar el siguiente

    baja(inicio)
    return orden


def dfs_pila(red, inicio):
    orden, vistos, pila = [], set(), [inicio]
    while pila:
        nodo = pila.pop()
        if nodo in vistos:                  # pudo entrar varias veces
            continue
        vistos.add(nodo)
        orden.append(nodo)
        for v in reversed(red[nodo]):       # al revés: el primero queda arriba
            if v not in vistos:
                pila.append(v)
    return orden
# @fin

g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]]
print(*dfs(g, 0))
print(*dfs_pila(g, 0))
