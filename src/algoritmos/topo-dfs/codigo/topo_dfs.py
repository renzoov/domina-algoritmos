# @mostrar
def orden(red):
    vistos = set()
    sale = []

    def baja(nodo):
        vistos.add(nodo)
        for v in red[nodo]:
            if v not in vistos:
                baja(v)
        sale.append(nodo)               # al salir: todo lo que va después ya está

    for n in range(len(red)):
        if n not in vistos:
            baja(n)
    return sale[::-1]                   # se da la vuelta una sola vez
# @fin

g = [[2], [2, 3], [4], [4], [5], []]
print(*orden(g))
