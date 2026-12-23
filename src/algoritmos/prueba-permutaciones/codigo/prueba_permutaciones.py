# @mostrar
def ordenes(letras):
    hallados, orden = [], []
    usada = [False] * len(letras)

    def probar():
        if len(orden) == len(letras):
            hallados.append("".join(orden))
            return
        for i, letra in enumerate(letras):
            if usada[i]:
                continue                    # ya está puesta
            usada[i] = True                 # elegir
            orden.append(letra)
            probar()                        # seguir
            orden.pop()                     # deshacer las dos cosas
            usada[i] = False

    probar()
    return hallados
# @fin

xs = ["A", "B", "C"]
print(*ordenes(xs))
