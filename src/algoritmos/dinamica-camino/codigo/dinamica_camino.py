# @mostrar
def camino(precio):
    d = [fila[:] for fila in precio]            # 1. la tabla, como siempre
    for f in range(len(d)):
        for c in range(len(d[0])):
            if f and c:
                d[f][c] += min(d[f - 1][c], d[f][c - 1])
            elif f or c:
                d[f][c] += d[f - 1][c] if f else d[f][c - 1]
    f, c, pasos = len(d) - 1, len(d[0]) - 1, ""     # 2. desde el final, hacia atrás
    while f or c:
        if c == 0 or (f and d[f - 1][c] <= d[f][c - 1]):
            pasos = "A" + pasos                 # se vino de arriba
            f -= 1
        else:
            pasos = "D" + pasos                 # se vino de la izquierda
            c -= 1
    return pasos
# @fin

t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]]
print(camino(t))
