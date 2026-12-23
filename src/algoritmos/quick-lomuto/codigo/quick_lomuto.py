# @mostrar
def particion(lista, desde, hasta):
    pivote = lista[hasta]
    i = desde                      # aquí irá el próximo menor
    for j in range(desde, hasta):
        if lista[j] < pivote:
            lista[i], lista[j] = lista[j], lista[i]
            i += 1
    lista[i], lista[hasta] = lista[hasta], lista[i]
    return i                       # el sitio del pivote


def ordenar(lista, desde=0, hasta=None):
    if hasta is None:
        hasta = len(lista) - 1
    if desde < hasta:
        p = particion(lista, desde, hasta)
        ordenar(lista, desde, p - 1)
        ordenar(lista, p + 1, hasta)
# @fin

lista = [6, 2, 8, 1, 7, 3, 4]
ordenar(lista)
print(*lista)
