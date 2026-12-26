# @mostrar
from math import factorial


def mayor(coste, limite):                       # el n más grande que aún cabe
    n = 0
    while coste(n + 1) <= limite:
        n += 1
    return n


costes = [lambda n: n**2, lambda n: n**3, lambda n: 2**n, factorial]
# @fin

print(*[mayor(c, 10**9) for c in costes])
print(*[mayor(c, 10**12) for c in costes])
