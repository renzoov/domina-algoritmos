# @mostrar
def componentes(red):
    grupo = [-1] * len(red)             # -1: todavía sin grupo
    k = 0
    for inicio in range(len(red)):
        if grupo[inicio] != -1:
            continue                    # ya lo alcanzó otro
        grupo[inicio] = k
        pila = [inicio]
        while pila:                     # todo lo que se alcanza es del grupo k
            for v in red[pila.pop()]:
                if grupo[v] == -1:
                    grupo[v] = k
                    pila.append(v)
        k += 1
    return grupo
# @fin

g = [[1, 2], [0, 2], [0, 1, 3], [2], [5], [4, 6], [5], [], []]
print(*componentes(g))
