# @mostrar
def mas_barato(precio):
    alto, ancho = len(precio), len(precio[0])
    d = [[0] * ancho for _ in range(alto)]      # d[f][c]: lo mínimo para llegar ahí
    for f in range(alto):
        for c in range(ancho):
            if f == 0 and c == 0:
                antes = 0                       # la salida
            elif f == 0:
                antes = d[f][c - 1]             # solo desde la izquierda
            elif c == 0:
                antes = d[f - 1][c]             # solo desde arriba
            else:
                antes = min(d[f - 1][c], d[f][c - 1])
            d[f][c] = antes + precio[f][c]
    return d[-1][-1]
# @fin

t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]]
print(mas_barato(t))
