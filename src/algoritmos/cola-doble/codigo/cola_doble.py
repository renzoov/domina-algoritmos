# @mostrar
from collections import deque


def girar(valores, k):
    cola = deque(valores)
    for _ in range(abs(k)):
        if k > 0:
            cola.appendleft(cola.pop())    # del final al principio
        else:
            cola.append(cola.popleft())    # del principio al final
    return cola
# @fin

print(*girar([1, 2, 3, 4, 5], 2))
print(*girar([1, 2, 3, 4, 5], -1))
