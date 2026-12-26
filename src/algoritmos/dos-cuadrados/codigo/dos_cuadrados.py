# @mostrar
def cuadrados(xs):
    sale = [0] * len(xs)
    i, j = 0, len(xs) - 1
    for k in range(len(xs) - 1, -1, -1):        # se llena desde el final
        if abs(xs[i]) > abs(xs[j]):
            sale[k] = xs[i] ** 2                # el mayor está en una de las puntas
            i += 1
        else:
            sale[k] = xs[j] ** 2
            j -= 1
    return sale
# @fin

print(*cuadrados([-7, -2, 0, 3, 5]))
