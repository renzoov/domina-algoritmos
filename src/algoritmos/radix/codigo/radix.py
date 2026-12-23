# @mostrar
def por_cifra(lista, lugar):
    inicio = [0] * 11
    for x in lista:
        inicio[x // lugar % 10 + 1] += 1
    for c in range(1, 11):
        inicio[c] += inicio[c - 1]     # dónde empieza cada cifra
    sale = [0] * len(lista)
    for x in lista:
        c = x // lugar % 10
        sale[inicio[c]] = x
        inicio[c] += 1
    return sale


def ordenar(lista):
    lugar, mayor = 1, max(lista)
    while mayor // lugar > 0:
        lista = por_cifra(lista, lugar)
        lugar *= 10                    # unidades, decenas, centenas…
    return lista
# @fin

print(*ordenar([170, 45, 75, 90, 2, 24, 66]))
