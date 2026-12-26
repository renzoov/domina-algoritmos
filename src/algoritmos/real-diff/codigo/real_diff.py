# @mostrar
def diff(a, b):
    # largo[i][j]: cuántas líneas comunes hay, en orden, desde a[i] y b[j]
    largo = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in reversed(range(len(a))):
        for j in reversed(range(len(b))):
            largo[i][j] = 1 + largo[i + 1][j + 1] if a[i] == b[j] else max(largo[i + 1][j], largo[i][j + 1])
    i = j = 0
    sale = []
    while i < len(a) or j < len(b):
        if i < len(a) and j < len(b) and a[i] == b[j]:
            sale.append("= " + a[i])
            i, j = i + 1, j + 1
        elif j == len(b) or i < len(a) and largo[i + 1][j] >= largo[i][j + 1]:
            sale.append("- " + a[i])                    # quitarla no pierde nada común
            i += 1
        else:
            sale.append("+ " + b[j])
            j += 1
    return sale
# @fin

print("\n".join(diff("pan leche huevos cafe".split(), "pan huevos te cafe".split())))
