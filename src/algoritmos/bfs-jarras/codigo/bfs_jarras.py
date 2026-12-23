# @mostrar
from collections import deque


def jarras(ca, cb, meta):               # ca y cb: lo que cabe en cada una
    dist = {(0, 0): 0}
    cola = deque([(0, 0)])
    while cola:
        a, b = cola.popleft()
        if meta in (a, b):
            return dist[a, b]
        x, y = min(a, cb - b), min(b, ca - a)       # lo que se puede pasar
        for s in [(ca, b), (a, cb), (0, b), (a, 0), (a - x, b + x), (a + y, b - y)]:
            if s not in dist:
                dist[s] = dist[a, b] + 1
                cola.append(s)
    return -1
# @fin

print(jarras(3, 5, 4))
print(jarras(2, 4, 3))
