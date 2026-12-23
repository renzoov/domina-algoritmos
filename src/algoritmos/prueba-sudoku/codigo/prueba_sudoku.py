# @mostrar
def sudoku(t):                                      # 0 = vacía
    n = len(t)
    lado = int(n ** 0.5)                            # 2 en el de 4 × 4, 3 en el de 9 × 9

    def cabe(f, c, x):
        for i in range(n):
            cuadro = t[f - f % lado + i // lado][c - c % lado + i % lado]
            if x in (t[f][i], t[i][c], cuadro):
                return False
        return True

    def rellenar(casilla):
        if casilla == n * n:
            return True                             # tablero lleno
        f, c = divmod(casilla, n)
        if t[f][c]:
            return rellenar(casilla + 1)            # ya venía puesta
        for x in range(1, n + 1):
            if cabe(f, c, x):
                t[f][c] = x                         # elegir
                if rellenar(casilla + 1):           # seguir
                    return True
                t[f][c] = 0                         # deshacer
        return False

    rellenar(0)
    return ["".join(map(str, fila)) for fila in t]
# @fin

t = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]]
print(*sudoku(t))
