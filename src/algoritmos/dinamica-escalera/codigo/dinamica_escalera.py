# @mostrar
def escalera(n, saltos):
    maneras = [1] + [0] * n                 # al suelo se llega de una manera
    for i in range(1, n + 1):
        for s in saltos:
            if s <= i:
                maneras[i] += maneras[i - s]    # el último salto fue de s
    return maneras[n]
# @fin

xs = [1, 2]
ys = [1, 2, 3]
print(escalera(8, xs))
print(escalera(8, ys))
