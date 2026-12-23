# @mostrar
def grupos(red):
    n = len(red)
    al_reves = [[] for _ in range(n)]
    for a in range(n):
        for b in red[a]:
            al_reves[b].append(a)

    vistos, sale = set(), []

    def primera(x):                     # apunta cada nodo al salir
        vistos.add(x)
        for v in red[x]:
            if v not in vistos:
                primera(v)
        sale.append(x)

    for x in range(n):
        if x not in vistos:
            primera(x)

    grupo = [-1] * n
    k = 0
    for inicio in reversed(sale):       # del último que salió al primero
        if grupo[inicio] != -1:
            continue
        grupo[inicio] = k
        pila = [inicio]
        while pila:                     # con las flechas al revés
            for v in al_reves[pila.pop()]:
                if grupo[v] == -1:
                    grupo[v] = k
                    pila.append(v)
        k += 1
    return grupo
# @fin

g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]]
print(*grupos(g))
