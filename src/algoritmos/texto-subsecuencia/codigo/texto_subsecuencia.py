# @mostrar
def es_subsecuencia(corta, larga):
    i = 0                                       # cuántas letras de la corta ya están
    for c in larga:
        if i < len(corta) and corta[i] == c:
            i += 1                              # encontrada: a por la siguiente
    return i == len(corta)
# @fin

print("si" if es_subsecuencia("mulo", "murcielago") else "no")
print("si" if es_subsecuencia("lomo", "murcielago") else "no")
