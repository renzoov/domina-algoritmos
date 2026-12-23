# @mostrar
def ordenar(lista):
    n = len(lista)
    for i in range(n - 1):
        menor = i
        for j in range(i + 1, n):
            if lista[j] < lista[menor]:
                menor = j    # se guarda la posición
        lista[i], lista[menor] = lista[menor], lista[i]
# @fin

lista = [5, 2, 4, 1, 3]
ordenar(lista)
print(*lista)
