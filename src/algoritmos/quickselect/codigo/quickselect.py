# @mostrar
def particion(lista, desde, hasta):
    medio = (desde + hasta) // 2   # el pivote, del medio al final
    lista[medio], lista[hasta] = lista[hasta], lista[medio]
    i = desde
    for j in range(desde, hasta):
        if lista[j] < lista[hasta]:
            lista[i], lista[j] = lista[j], lista[i]
            i += 1
    lista[i], lista[hasta] = lista[hasta], lista[i]
    return i


def k_menor(lista, k):
    desde, hasta, busca = 0, len(lista) - 1, k - 1
    while True:
        p = particion(lista, desde, hasta)
        if p == busca:
            return lista[p]
        if p < busca:
            desde = p + 1          # está a la derecha
        else:
            hasta = p - 1          # está a la izquierda
# @fin

print(k_menor([6, 2, 8, 1, 7, 3, 4], 3))
print(k_menor([6, 2, 8, 1, 7, 3, 4], 6))
