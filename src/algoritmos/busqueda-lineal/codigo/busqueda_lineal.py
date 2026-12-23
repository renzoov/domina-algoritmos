# @mostrar
def buscar(lista, buscado):
    for i in range(len(lista)):
        if lista[i] == buscado:
            return i
    return -1
# @fin

numeros = [7, 3, 8, 9, 2, 5]
print(buscar(numeros, 9))
print(buscar(numeros, 6))
