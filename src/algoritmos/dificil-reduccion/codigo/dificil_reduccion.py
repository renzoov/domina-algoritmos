# @mostrar
def todos_amigos(n, amigos, k):                 # un grupo de k en el que todos se conocen
    for m in range(2**n):
        g = [i for i in range(n) if m >> i & 1]
        if len(g) == k and all((a, b) in amigos for a in g for b in g if a < b):
            return g
    return None


def nadie_se_conoce(n, amigos, k):              # no se resuelve: se traduce
    al_reves = {(a, b) for b in range(n) for a in range(b) if (a, b) not in amigos}
    return todos_amigos(n, al_reves, k)
# @fin

amigos = {(0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5)}
print(*todos_amigos(6, amigos, 3))
print(*nadie_se_conoce(6, amigos, 2))
