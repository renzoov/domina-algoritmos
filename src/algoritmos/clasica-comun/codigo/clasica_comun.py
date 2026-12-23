# @mostrar
def comun(a, b):
    t = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]     # t[f][c]: f letras de a, c de b
    for f in range(1, len(a) + 1):
        for c in range(1, len(b) + 1):
            if a[f - 1] == b[c - 1]:
                t[f][c] = t[f - 1][c - 1] + 1               # la misma letra: se aprovecha
            else:
                t[f][c] = max(t[f - 1][c], t[f][c - 1])     # se descarta una u otra
    return t[-1][-1]
# @fin

print(comun("GASTO", "GATOS"))
