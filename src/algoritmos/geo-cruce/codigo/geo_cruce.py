# @mostrar
def lado(a, b, c):                          # 1 izquierda, -1 derecha, 0 en la recta
    z = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return (z > 0) - (z < 0)


def dentro(a, b, p):                        # p ya está en la recta: ¿cae entre a y b?
    return min(a[0], b[0]) <= p[0] <= max(a[0], b[0]) and min(a[1], b[1]) <= p[1] <= max(a[1], b[1])


def se_cruzan(a, b, c, d):
    l1, l2, l3, l4 = lado(a, b, c), lado(a, b, d), lado(c, d, a), lado(c, d, b)
    if l1 != l2 and l3 != l4:
        return True                         # cada uno separa las puntas del otro
    return (l1 == 0 and dentro(a, b, c)) or (l2 == 0 and dentro(a, b, d)) \
        or (l3 == 0 and dentro(c, d, a)) or (l4 == 0 and dentro(c, d, b))
# @fin

casos = [((0, 0), (6, 4), (1, 4), (5, 0)), ((0, 0), (2, 4), (3, 0), (6, 1)), ((0, 0), (4, 2), (4, 2), (6, 0))]
print(*["si" if se_cruzan(*x) else "no" for x in casos])
