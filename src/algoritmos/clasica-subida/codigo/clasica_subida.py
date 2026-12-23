# @mostrar
from bisect import bisect_left


def subida(xs):
    d = []                              # d[i]: la más larga que acaba justo en i
    for i, x in enumerate(xs):
        antes = [d[j] for j in range(i) if xs[j] < x]
        d.append(1 + max(antes, default=0))
    return max(d, default=0)


def subida_rapida(xs):
    finales = []                        # finales[k]: el menor final de una subida de k + 1
    for x in xs:
        k = bisect_left(finales, x)     # búsqueda binaria
        finales[k:k + 1] = [x]          # sustituye, o añade si va al final
    return len(finales)
# @fin

xs = [3, 1, 4, 1, 5, 9, 2, 6]
print(subida(xs))
print(subida_rapida(xs))
