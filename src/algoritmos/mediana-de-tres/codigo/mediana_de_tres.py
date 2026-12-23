# @mostrar
def elegir(lista):
    """La posición de la mediana entre el primero, el medio y el último."""
    a, b, c = 0, len(lista) // 2, len(lista) - 1
    if lista[a] > lista[b]:
        a, b = b, a
    if lista[b] > lista[c]:
        b = c if lista[c] > lista[a] else a
    return b
# @fin

print(elegir([9, 2, 5, 7, 4]))
print(elegir([1, 2, 3, 4, 5]))
