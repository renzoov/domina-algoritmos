# @mostrar
def diferencias(xs):                            # cada uno, menos el anterior
    return [x - y for x, y in zip(xs, [0] + xs)]


def rachas(xs):
    sale = []
    for x in xs:
        if sale and sale[-1][0] == x:
            sale[-1][1] += 1
        else:
            sale.append([x, 1])
    return sale


def recupera(rs):                               # al revés, sin perder nada
    xs, va = [], 0
    for d, veces in rs:
        for _ in range(veces):
            va += d
            xs.append(va)
    return xs
# @fin

fila = [10, 12, 14, 16, 18, 20, 20, 20, 20]
print(len(rachas(fila)))
rs = rachas(diferencias(fila))
print(*[f"{x}x{n}" for x, n in rs])
assert recupera(rs) == fila
