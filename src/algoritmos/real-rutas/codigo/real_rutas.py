# @mostrar
NADA = 10**9


def prepara(n, calles):                         # una vez, con calma
    d = [[NADA] * n for _ in range(n)]
    for a, b, km in calles:
        d[a][b] = d[b][a] = km
    for v in range(n):                          # quita los cruces, del menos al más importante
        for a in range(v + 1, n):
            for b in range(v + 1, n):           # y deja un atajo entre los que unía
                d[a][b] = min(d[a][b], d[a][v] + d[v][b])
    return d


def sube(d, desde):                             # siempre a cruces más importantes
    km = {desde: 0}
    for v in range(desde, len(d)):
        if v in km:
            for w in range(v + 1, len(d)):
                if d[v][w] < NADA:
                    km[w] = min(km.get(w, NADA), km[v] + d[v][w])
    return km
# @fin

calles = [(0, 5, 2), (5, 1, 3), (1, 7, 2), (7, 2, 4), (2, 8, 1), (8, 3, 3),
          (3, 6, 2), (6, 4, 1), (5, 6, 9), (4, 9, 2), (9, 0, 5), (7, 8, 4)]
d = prepara(10, calles)
a, b = sube(d, 0), sube(d, 3)
print(min(a[v] + b[v] for v in a if v in b))    # el mejor punto de encuentro
print(len(a), len(b))
