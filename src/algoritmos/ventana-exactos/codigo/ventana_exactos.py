# @mostrar
from collections import Counter


def hasta(xs, k):                               # tramos con k distintos o menos
    dentro, izq, total = Counter(), 0, 0
    for der, x in enumerate(xs):
        dentro[x] += 1
        while len(dentro) > k:
            dentro[xs[izq]] -= 1
            if dentro[xs[izq]] == 0:
                del dentro[xs[izq]]             # sin esto, seguiría contando
            izq += 1
        total += der - izq + 1                  # los que acaban aquí
    return total


def justo(xs, k):
    return hasta(xs, k) - hasta(xs, k - 1)      # exactamente k
# @fin

print(justo([1, 1, 2, 3, 3], 2))
