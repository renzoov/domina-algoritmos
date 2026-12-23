# @mostrar
def ordenar(lista):
    n, origen, destino = len(lista), list(lista), [0] * len(lista)
    tam = 1
    while tam < n:
        for desde in range(0, n, 2 * tam):
            medio = min(desde + tam, n)
            fin = min(desde + 2 * tam, n)
            i, j = desde, medio
            for k in range(desde, fin):
                if j == fin or (i < medio and origen[i] <= origen[j]):
                    destino[k] = origen[i]
                    i += 1
                else:
                    destino[k] = origen[j]
                    j += 1
        origen, destino = destino, origen    # cambian de papel
        tam *= 2
    return origen
# @fin

print(*ordenar([6, 3, 8, 1, 7]))
