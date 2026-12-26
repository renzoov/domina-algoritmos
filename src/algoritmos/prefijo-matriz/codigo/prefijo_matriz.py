# @mostrar
def prefijos(m):
    filas, cols = len(m), len(m[0])
    p = [[0] * (cols + 1) for _ in range(filas + 1)]    # una fila y una columna de ceros
    for f in range(filas):
        for c in range(cols):
            p[f + 1][c + 1] = m[f][c] + p[f][c + 1] + p[f + 1][c] - p[f][c]
    return p


def rectangulo(p, f1, c1, f2, c2):              # con los extremos dentro
    return p[f2 + 1][c2 + 1] - p[f1][c2 + 1] - p[f2 + 1][c1] + p[f1][c1]
# @fin

p = prefijos([[3, 1, 4, 2], [1, 5, 9, 2], [6, 5, 3, 5]])
print(rectangulo(p, 1, 1, 2, 2))
