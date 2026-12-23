# @mostrar
def ordenar(lista, desde=0, hasta=None):
    if hasta is None:
        hasta = len(lista) - 1
    if desde >= hasta:
        return
    pivote = lista[(desde + hasta) // 2]
    a, i, b = desde, desde, hasta
    while i <= b:
        if lista[i] < pivote:
            lista[a], lista[i] = lista[i], lista[a]
            a += 1
            i += 1
        elif lista[i] > pivote:
            lista[b], lista[i] = lista[i], lista[b]
            b -= 1                 # i no avanza: falta mirarlo
        else:
            i += 1
    ordenar(lista, desde, a - 1)
    ordenar(lista, b + 1, hasta)   # los iguales no se tocan
# @fin

lista = [4, 1, 4, 7, 4, 2, 6]
ordenar(lista)
print(*lista)
