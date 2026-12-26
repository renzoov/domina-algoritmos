# @mostrar
def envolvente(puntos):
    ps = sorted(set(puntos))                        # de izquierda a derecha
    if len(ps) < 3:
        return ps

    def media(orden):
        m = []
        for p in orden:
            while len(m) > 1 and cruz(m[-2], m[-1], p) <= 0:
                m.pop()                             # el último se quedaba hacia dentro
            m.append(p)
        return m[:-1]                               # la punta la pone la otra media
    return media(ps) + media(ps[::-1])              # la de abajo y la de arriba


def cruz(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
# @fin

r = envolvente([(0, 1), (1, 4), (2, 0), (2, 2), (4, 2), (5, 4), (6, 1)])
print(*[f"{x},{y}" for x, y in r])
