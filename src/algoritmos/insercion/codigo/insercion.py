# @mostrar
def ordenar(lista):
    for i in range(1, len(lista)):
        valor = lista[i]
        j = i
        while j > 0 and lista[j - 1] > valor:
            lista[j] = lista[j - 1]    # el mayor se corre
            j -= 1
        lista[j] = valor
# @fin

lista = [5, 2, 4, 1, 3]
ordenar(lista)
print(*lista)
