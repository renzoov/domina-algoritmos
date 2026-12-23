# @mostrar
from bisect import bisect_right, insort


def en_orden(valores):
    orden = []
    for x in valores:
        insort(orden, x)        # busca en O(log n) y mueve en O(n)
    return orden


def menor_y_siguiente(valores, x):
    orden = en_orden(valores)
    return orden[0], orden[bisect_right(orden, x)]
# @fin

print(*en_orden([8, 3, 10, 1, 6]))
for x in menor_y_siguiente([8, 3, 10, 1, 6], 6):
    print(x)
