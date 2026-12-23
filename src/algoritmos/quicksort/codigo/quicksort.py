# @mostrar
def ordenar(lista):
    if len(lista) < 2:
        return lista
    pivote = lista[-1]
    resto = lista[:-1]
    menores = [x for x in resto if x < pivote]
    mayores = [x for x in resto if x >= pivote]
    return ordenar(menores) + [pivote] + ordenar(mayores)
# @fin

print(*ordenar([6, 2, 8, 1, 7, 3, 4]))
