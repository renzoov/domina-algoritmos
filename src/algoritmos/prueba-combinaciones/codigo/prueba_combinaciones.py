# @mostrar
def equipos(n, k):
    hallados, equipo = [], []

    def probar(desde):
        if len(equipo) == k:
            hallados.append("".join(map(str, equipo)))
            return
        faltan = k - len(equipo)
        for x in range(desde, n - faltan + 2):      # deja sitio para los que faltan
            equipo.append(x)
            probar(x + 1)                           # solo mayores que x
            equipo.pop()

    probar(1)
    return hallados
# @fin

print(*equipos(4, 2))
