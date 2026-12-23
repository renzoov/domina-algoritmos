# @mostrar
def grados(n, aristas):
    g = [0] * n
    for a, b in aristas:        # cada arista cuenta para sus dos extremos
        g[a] += 1
        g[b] += 1
    return g
# @fin

a = [(0, 1), (0, 2), (1, 2), (1, 3), (3, 4)]
print(*grados(5, a))
