# @mostrar
def construir(xs):
    # Las hojas ya cumplen: se empieza por el último padre
    for i in range(len(xs) // 2 - 1, -1, -1):
        hundir(xs, i)


def hundir(xs, i):
    n = len(xs)
    while 2 * i + 1 < n:
        h = 2 * i + 1
        if h + 1 < n and xs[h + 1] < xs[h]:
            h += 1
        if xs[i] <= xs[h]:
            break
        xs[i], xs[h] = xs[h], xs[i]
        i = h
# @fin

xs = [9, 7, 5, 3, 8, 2, 1]
construir(xs)
print(*xs)
