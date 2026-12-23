# @mostrar
# Python pide la llave de cada dato, no una comparación
def de_mayor_a_menor(lista):
    return sorted(lista, reverse=True)


def por_largo(palabras):
    return sorted(palabras, key=len)
# @fin

print(*de_mayor_a_menor([10, 9, 1, 25]))
print(*por_largo(["pera", "uva", "sandia", "melon"]))
