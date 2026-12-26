# @mostrar
def una_vez(xs, meta):
    d = [1] + [0] * meta
    for x in xs:
        for s in range(meta, x - 1, -1):    # de mayor a menor: cada x se usa una vez
            d[s] += d[s - x]
    return d[meta]


def sin_limite(xs, meta):
    d = [1] + [0] * meta
    for x in xs:
        for s in range(x, meta + 1):        # de menor a mayor: x se puede repetir
            d[s] += d[s - x]
    return d[meta]


def con_orden(xs, meta):
    d = [1] + [0] * meta
    for s in range(1, meta + 1):            # las sumas, por fuera
        for x in xs:                        # cualquiera puede ser el último
            if x <= s:
                d[s] += d[s - x]
    return d[meta]
# @fin

print(una_vez([1, 2, 3], 4), sin_limite([1, 2, 3], 4), con_orden([1, 2, 3], 4))
