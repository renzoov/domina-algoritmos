# @mostrar
def equipos(red):
    lado = [-1] * len(red)
    for inicio in range(len(red)):          # por si hay varios trozos
        if lado[inicio] != -1:
            continue
        lado[inicio] = 0
        cola = [inicio]
        for x in cola:
            for v in red[x]:
                if lado[v] == -1:
                    lado[v] = 1 - lado[x]   # el equipo contrario
                    cola.append(v)
                elif lado[v] == lado[x]:
                    return []               # dos vecinos en el mismo equipo
    return lado
# @fin

g = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]]
print(*equipos(g))
