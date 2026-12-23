# @mostrar
def particion(lista, desde, hasta):
    pivote = lista[(desde + hasta) // 2]
    i, j = desde, hasta
    while True:
        while lista[i] < pivote:
            i += 1
        while lista[j] > pivote:
            j -= 1
        if i >= j:
            return j               # el corte va después de j
        lista[i], lista[j] = lista[j], lista[i]
        i += 1
        j -= 1


def ordenar(lista, desde=0, hasta=None):
    if hasta is None:
        hasta = len(lista) - 1
    if desde < hasta:
        corte = particion(lista, desde, hasta)
        ordenar(lista, desde, corte)        # corte incluido
        ordenar(lista, corte + 1, hasta)
# @fin

lista = [6, 2, 8, 4, 7, 3, 1]
ordenar(lista)
print(*lista)
