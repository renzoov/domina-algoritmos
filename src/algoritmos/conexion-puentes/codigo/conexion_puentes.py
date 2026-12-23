# @mostrar
def puentes(red):
    entra, bajo = [0] * len(red), [0] * len(red)
    reloj, encontrados = 0, []

    def baja(x, padre):
        nonlocal reloj
        reloj += 1
        entra[x] = bajo[x] = reloj
        for v in red[x]:
            if v == padre:
                continue                            # la arista por la que se llegó
            if entra[v]:
                bajo[x] = min(bajo[x], entra[v])    # otro camino hacia arriba
                continue
            baja(v, x)
            bajo[x] = min(bajo[x], bajo[v])
            if bajo[v] > entra[x]:                  # desde v no se sube ni hasta x
                encontrados.append(f"{x}-{v}")

    for x in range(len(red)):
        if not entra[x]:
            baja(x, -1)
    return encontrados
# @fin

g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]]
print(*puentes(g))
