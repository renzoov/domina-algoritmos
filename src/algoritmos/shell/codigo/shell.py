# @mostrar
def ordenar(lista):
    n = len(lista)
    salto = n // 2
    while salto > 0:
        for i in range(salto, n):
            valor = lista[i]
            j = i
            while j >= salto and lista[j - salto] > valor:
                lista[j] = lista[j - salto]
                j -= salto
            lista[j] = valor
        salto //= 2    # cada vez más corto, hasta 1
# @fin

lista = [8, 5, 3, 7, 1, 6, 2, 4]
ordenar(lista)
print(*lista)
