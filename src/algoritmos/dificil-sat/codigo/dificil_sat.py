# @mostrar
def cumple(formula, valores):                   # cada grupo necesita al menos un acierto
    return all(any(valores[abs(x) - 1] == (x > 0) for x in grupo) for grupo in formula)


def resuelve(n, formula):
    for m in range(2**n):                       # todas las combinaciones de sí y no
        valores = [bool(m >> i & 1) for i in range(n)]
        if cumple(formula, valores):
            return valores
    return None
# @fin

print(*[int(v) for v in resuelve(4, [[1, 2], [-1, 3], [-3, 4], [-2, 4], [-1, -4]])])
print("si" if resuelve(3, [[1, 2], [-1, 3], [-2, 3], [-3]]) else "no")
