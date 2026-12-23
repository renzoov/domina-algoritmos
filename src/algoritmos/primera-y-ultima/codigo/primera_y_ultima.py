# @mostrar
def primera(lista, x):
    izq, der, respuesta = 0, len(lista) - 1, -1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == x:
            respuesta = medio    # se anota...
            der = medio - 1      # ...y se sigue a la izquierda
        elif lista[medio] < x:
            izq = medio + 1
        else:
            der = medio - 1
    return respuesta


def ultima(lista, x):
    izq, der, respuesta = 0, len(lista) - 1, -1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == x:
            respuesta = medio
            izq = medio + 1      # lo único que cambia
        elif lista[medio] < x:
            izq = medio + 1
        else:
            der = medio - 1
    return respuesta
# @fin

lista = [1, 3, 3, 3, 3, 5, 8, 9]
print(primera(lista, 3))
print(ultima(lista, 3))
