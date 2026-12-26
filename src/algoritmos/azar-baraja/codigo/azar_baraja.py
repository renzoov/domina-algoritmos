# @mostrar
def reparto(xs, justa, i=0, veces=None):        # veces: cada orden y cuántas suertes llevan a él
    veces = {} if veces is None else veces
    if i == len(xs):
        orden = "".join(map(str, xs))
        veces[orden] = veces.get(orden, 0) + 1
        return veces
    desde = i if justa else 0                   # la justa solo elige entre los que quedan
    for j in range(desde, len(xs)):             # todas las suertes, no una al azar
        xs[i], xs[j] = xs[j], xs[i]
        reparto(xs, justa, i + 1, veces)
        xs[i], xs[j] = xs[j], xs[i]             # deshace
    return veces
# @fin

for justa in (False, True):
    veces = reparto([1, 2, 3], justa)
    print(*[veces[k] for k in sorted(veces)])
