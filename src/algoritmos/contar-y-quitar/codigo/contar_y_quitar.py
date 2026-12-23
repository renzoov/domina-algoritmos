# @mostrar
def contar(palabras):
    veces = {}
    for p in palabras:
        veces[p] = veces.get(p, 0) + 1
    return veces


def sin_repetir(palabras):
    vistas = set()
    resultado = []
    for p in palabras:
        if p not in vistas:
            vistas.add(p)
            resultado.append(p)
    return resultado
# @fin

palabras = "sol mar sol luz mar sol".split()
print(contar(palabras)["sol"])
print(*sin_repetir(palabras))
