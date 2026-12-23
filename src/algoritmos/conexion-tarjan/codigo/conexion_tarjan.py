# @mostrar
def grupos(red):
    n = len(red)
    entra, bajo, grupo = [0] * n, [0] * n, [-1] * n
    pila = []
    reloj = k = 0

    def baja(x):
        nonlocal reloj, k
        reloj += 1
        entra[x] = bajo[x] = reloj
        pila.append(x)
        for v in red[x]:
            if not entra[v]:                        # nuevo: se baja a él
                baja(v)
                bajo[x] = min(bajo[x], bajo[v])
            elif grupo[v] == -1:                    # sigue en la pila: se puede volver a él
                bajo[x] = min(bajo[x], entra[v])
        if bajo[x] == entra[x]:                     # x es el principio de un grupo
            while grupo[x] == -1:
                grupo[pila.pop()] = k
            k += 1

    for x in range(n):
        if not entra[x]:
            baja(x)
    return grupo
# @fin

g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]]
print(*grupos(g))
