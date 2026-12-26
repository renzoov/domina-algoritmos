# @mostrar
def k_esimo(m, k):
    n = len(m)

    def cuantos(x):                             # cuántos hay menores o iguales que x
        f, c, total = n - 1, 0, 0               # desde la esquina de abajo a la izquierda
        while f >= 0 and c < n:
            if m[f][c] <= x:
                total += f + 1                  # toda la columna, de f hacia arriba
                c += 1
            else:
                f -= 1
        return total
    desde, hasta = m[0][0], m[-1][-1]
    while desde < hasta:
        medio = (desde + hasta) // 2
        if cuantos(medio) >= k:
            hasta = medio
        else:
            desde = medio + 1
    return desde
# @fin

print(k_esimo([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8))
