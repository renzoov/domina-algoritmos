# @mostrar
def unir(palabras, separador):
    piezas = []
    for i, palabra in enumerate(palabras):
        if i > 0:
            piezas.append(separador)
        piezas.append(palabra)
    return "".join(piezas)
# @fin

print(unir(["sol", "mar", "luz"], "-"))
print(unir(["pan"], "-"))
print(len(unir([], "-")))
