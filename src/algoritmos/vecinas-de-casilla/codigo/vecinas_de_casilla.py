# @mostrar
PASOS = [(-1, 0), (1, 0), (0, -1), (0, 1)]      # arriba, abajo, izquierda, derecha


def vecinas(filas, columnas, f, c):
    r = []
    for df, dc in PASOS:
        x, y = f + df, c + dc
        if 0 <= x < filas and 0 <= y < columnas:    # ¿dentro del tablero?
            r.append(x * columnas + y)
    return r
# @fin

print(*vecinas(4, 5, 1, 2))
print(*vecinas(4, 5, 0, 0))
