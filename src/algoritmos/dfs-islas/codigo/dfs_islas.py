# @mostrar
def islas(mapa):
    tierra = {(f, c) for f, fila in enumerate(mapa) for c, x in enumerate(fila) if x == "#"}
    cuantas = 0
    while tierra:
        cuantas += 1                        # queda tierra: hay otra isla
        pila = [tierra.pop()]
        while pila:                         # se quita la isla entera
            f, c = pila.pop()
            for v in (f - 1, c), (f + 1, c), (f, c - 1), (f, c + 1):
                if v in tierra:
                    tierra.remove(v)
                    pila.append(v)
    return cuantas
# @fin

m = ["##..#", "#...#", "..#..", "##.##"]
print(islas(m))
