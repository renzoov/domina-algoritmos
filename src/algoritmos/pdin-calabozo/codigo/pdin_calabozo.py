# @mostrar
def vida_minima(sala):
    alto, ancho = len(sala), len(sala[0])
    d = [[0] * ancho for _ in range(alto)]          # d[f][c]: la vida con la que hay que entrar ahí
    for f in range(alto - 1, -1, -1):               # desde el final hacia el principio
        for c in range(ancho - 1, -1, -1):
            sale = [1] if f == alto - 1 and c == ancho - 1 else []  # al final basta con salir con 1
            if f + 1 < alto:
                sale.append(d[f + 1][c])
            if c + 1 < ancho:
                sale.append(d[f][c + 1])
            d[f][c] = max(1, min(sale) - sala[f][c])    # nunca se puede entrar con menos de 1
    return d[0][0]
# @fin

print(vida_minima([[-1, -4, 2], [-3, -2, 5], [4, -6, -1]]))
