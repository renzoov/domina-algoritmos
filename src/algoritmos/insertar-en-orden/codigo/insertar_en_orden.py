# @mostrar
def donde(lista, x):
    izq, der = 0, len(lista) - 1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] < x:
            izq = medio + 1
        else:
            der = medio - 1
    return izq    # el primero que no es menor que x


def insertar(lista, x):
    lista.insert(donde(lista, x), x)
# @fin

lista = [2, 5, 8, 12]
print(donde(lista, 6))
for x in [6, 20]:
    insertar(lista, x)
print(*lista)
