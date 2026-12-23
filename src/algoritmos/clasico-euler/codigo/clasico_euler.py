# @mostrar
def recorrido(lineas):                      # lineas[a][b]: cuántas unen a con b
    quedan = [fila[:] for fila in lineas]
    impares = [x for x, fila in enumerate(lineas) if sum(fila) % 2]
    if len(impares) > 2:
        return []                           # imposible
    pila = [impares[0] if impares else 0]
    camino = []
    while pila:
        x = pila[-1]
        v = next((v for v, c in enumerate(quedan[x]) if c > 0), -1)
        if v == -1:
            camino.append(pila.pop())       # sin salida: se apunta y se retrocede
        else:
            quedan[x][v] -= 1               # se borra la línea en los dos sentidos
            quedan[v][x] -= 1
            pila.append(v)
    return camino
# @fin

g = [[0, 1, 1, 1, 0], [1, 0, 1, 1, 0], [1, 1, 0, 1, 1], [1, 1, 1, 0, 1], [0, 0, 1, 1, 0]]
print(*recorrido(g))
