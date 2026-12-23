# @mostrar
def k_mayores(xs, k):
    m = xs[:k]                  # los k primeros, en un montículo de mínimos
    for i in range(k // 2 - 1, -1, -1):
        hundir(m, i)
    for x in xs[k:]:
        if x > m[0]:            # gana al peor de los elegidos
            m[0] = x
            hundir(m, 0)
    return m


def hundir(m, i):
    while 2 * i + 1 < len(m):
        h = 2 * i + 1
        if h + 1 < len(m) and m[h + 1] < m[h]:
            h += 1
        if m[i] <= m[h]:
            break
        m[i], m[h] = m[h], m[i]
        i = h
# @fin

print(*k_mayores([5, 2, 9, 4, 7, 1, 8], 3))
