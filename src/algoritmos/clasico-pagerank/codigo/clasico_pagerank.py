# @mostrar
def importancia(enlaces):
    n = len(enlaces)
    peso = [1 / n] * n                          # al empezar, todas igual
    for _ in range(50):
        nuevo = [0.15 / n] * n                  # quien se cansa salta a cualquiera
        for pagina, salidas in enumerate(enlaces):
            destinos = salidas or range(n)      # sin enlaces: también a cualquiera
            for v in destinos:
                nuevo[v] += 0.85 * peso[pagina] / len(destinos)
        peso = nuevo
    return [round(100 * p) for p in peso]
# @fin

g = [[1, 2], [2], [0], [2]]
print(*importancia(g))
