# @mostrar
NUEVO, EN_MARCHA, TERMINADO = 0, 1, 2


def hay_ciclo(red):
    estado = [NUEVO] * len(red)

    def baja(nodo):
        estado[nodo] = EN_MARCHA
        for v in red[nodo]:
            if estado[v] == EN_MARCHA:      # está en el camino que nos trajo aquí
                return True
            if estado[v] == NUEVO and baja(v):
                return True
        estado[nodo] = TERMINADO
        return False

    return any(estado[n] == NUEVO and baja(n) for n in range(len(red)))
# @fin

g = [[1], [2, 3], [4], [4], [1]]
h = [[1], [2, 3], [4], [4], []]
print("si" if hay_ciclo(g) else "no")
print("si" if hay_ciclo(h) else "no")
