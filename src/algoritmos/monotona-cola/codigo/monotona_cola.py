# @mostrar
from collections import deque


def maximos(xs, k):
    cola, sale = deque(), []                    # posiciones, de mayor a menor valor
    for i, x in enumerate(xs):
        while cola and xs[cola[-1]] <= x:
            cola.pop()                          # nunca más será el mayor
        cola.append(i)
        if cola[0] == i - k:
            cola.popleft()                      # el mayor ha salido de la ventana
        if i >= k - 1:
            sale.append(xs[cola[0]])            # el mayor está siempre delante
    return sale
# @fin

print(*maximos([4, 2, 1, 5, 3, 2, 1], 3))
