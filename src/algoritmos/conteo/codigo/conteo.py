# @mostrar
def ordenar(lista):
    veces = [0] * (max(lista) + 1)    # una casilla por valor
    for x in lista:
        veces[x] += 1
    sale = []
    for valor, n in enumerate(veces):
        sale.extend([valor] * n)
    return sale
# @fin

print(*ordenar([3, 0, 2, 3, 0, 5]))
