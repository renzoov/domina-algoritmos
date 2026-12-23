# @mostrar
def mochila(cajas, caben):                          # cada caja: [kilos, valor]
    t = [[0] * (caben + 1)]                         # sin cajas, todo vale 0
    for kilos, valor in cajas:
        arriba = t[-1]
        fila = arriba[:]                            # sin esta caja
        for c in range(kilos, caben + 1):
            con = valor + arriba[c - kilos]         # con ella, y lo mejor en el resto
            fila[c] = max(fila[c], con)
        t.append(fila)
    return t[-1][caben]
# @fin

cs = [[1, 1], [3, 4], [4, 5], [5, 7]]
print(mochila(cs, 7))
