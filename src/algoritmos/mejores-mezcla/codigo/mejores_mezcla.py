# @mostrar
from heapq import heapify, heappop, heapreplace


def mezclar(listas):
    cabezas = [(xs[0], l, 0) for l, xs in enumerate(listas) if xs]  # (valor, lista, posición)
    heapify(cabezas)
    sale = []
    while cabezas:
        x, l, i = cabezas[0]                    # la menor de todas
        sale.append(x)
        if i + 1 < len(listas[l]):
            heapreplace(cabezas, (listas[l][i + 1], l, i + 1))  # la sustituye la siguiente de su lista
        else:
            heappop(cabezas)                    # esa lista se ha acabado
    return sale
# @fin

print(*mezclar([[1, 4, 9], [2, 3, 8], [5, 6, 7]]))
