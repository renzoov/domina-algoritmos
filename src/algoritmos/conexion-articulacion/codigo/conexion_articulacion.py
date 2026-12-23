# @mostrar
def puntos(red):
    entra, bajo = [0] * len(red), [0] * len(red)
    criticos = set()
    reloj = 0

    def baja(x, padre):
        nonlocal reloj
        reloj += 1
        entra[x] = bajo[x] = reloj
        hijos = 0
        for v in red[x]:
            if entra[v]:
                bajo[x] = min(bajo[x], entra[v])
                continue
            hijos += 1
            baja(v, x)
            bajo[x] = min(bajo[x], bajo[v])
            if padre != -1 and bajo[v] >= entra[x]:     # v no puede saltarse a x
                criticos.add(x)
        if padre == -1 and hijos > 1:                   # la raíz une varias ramas
            criticos.add(x)

    for x in range(len(red)):
        if not entra[x]:
            baja(x, -1)
    return sorted(criticos)
# @fin

g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]]
print(*puntos(g))
