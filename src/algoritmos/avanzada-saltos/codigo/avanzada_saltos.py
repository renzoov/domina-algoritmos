# @mostrar
from collections import deque


def saltos(premios, k):
    d = []                                  # d[i]: lo mejor al llegar a i
    cola = deque()                          # posiciones, de mejor a peor
    for i, premio in enumerate(premios):
        if cola and cola[0] < i - k:
            cola.popleft()                  # se quedó demasiado atrás
        d.append(premio + (d[cola[0]] if cola else 0))
        while cola and d[cola[-1]] <= d[i]:
            cola.pop()                      # nunca volverá a ganar
        cola.append(i)
    return d[-1]
# @fin

xs = [2, -1, -4, 3, -2, -5, 4]
print(saltos(xs, 3))
