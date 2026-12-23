# @mostrar
def buscar(lista, x):
    izq, der = 0, len(lista) - 1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == x:
            return medio
        if lista[izq] <= lista[medio]:          # izquierda en orden
            if lista[izq] <= x < lista[medio]:
                der = medio - 1
            else:
                izq = medio + 1
        else:                                   # derecha en orden
            if lista[medio] < x <= lista[der]:
                izq = medio + 1
            else:
                der = medio - 1
    return -1
# @fin

lista = [30, 40, 50, 60, 5, 10, 20]
print(buscar(lista, 10))
print(buscar(lista, 7))
