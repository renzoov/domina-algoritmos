# @mostrar
def mochila(cajas, caben):              # una sola fila
    d = [0] * (caben + 1)
    for kilos, valor in cajas:
        for c in range(caben, kilos - 1, -1):       # de derecha a izquierda
            d[c] = max(d[c], valor + d[c - kilos])
    return d[caben]


def comun(a, b):                        # dos filas: la de arriba y la que se escribe
    arriba = [0] * (len(b) + 1)
    for x in a:
        fila = [0]
        for c, y in enumerate(b, 1):
            fila.append(arriba[c - 1] + 1 if x == y else max(arriba[c], fila[c - 1]))
        arriba = fila
    return arriba[-1]
# @fin

cs = [[1, 1], [3, 4], [4, 5], [5, 7]]
print(mochila(cs, 7))
print(comun("GASTO", "GATOS"))
