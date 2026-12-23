# @mostrar
import heapq


def probar(xs):
    menores = list(xs)
    heapq.heapify(menores)              # O(n), en el lugar
    print(heapq.heappop(menores))
    print(heapq.heappop(menores))

    mayores = [-x for x in xs]          # el truco del signo
    heapq.heapify(mayores)
    print(-heapq.heappop(mayores))
# @fin

probar([5, 2, 8, 1])
