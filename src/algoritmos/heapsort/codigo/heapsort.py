# @mostrar
def heapsort(xs):
    n = len(xs)
    for i in range(n // 2 - 1, -1, -1):
        hundir(xs, i, n)            # montículo de máximos
    for fin in range(n - 1, 0, -1):
        xs[0], xs[fin] = xs[fin], xs[0]     # el mayor, a su sitio
        hundir(xs, 0, fin)          # solo hasta fin


def hundir(xs, i, n):
    while 2 * i + 1 < n:
        h = 2 * i + 1
        if h + 1 < n and xs[h + 1] > xs[h]:
            h += 1                  # el mayor de los dos hijos
        if xs[i] >= xs[h]:
            break
        xs[i], xs[h] = xs[h], xs[i]
        i = h
# @fin

xs = [5, 9, 3, 7, 1, 8]
heapsort(xs)
print(*xs)
