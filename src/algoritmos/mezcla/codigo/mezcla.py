# @mostrar
def ordenar(lista):
    if len(lista) < 2:
        return lista              # uno solo ya está en orden
    medio = len(lista) // 2
    a = ordenar(lista[:medio])
    b = ordenar(lista[medio:])
    return mezclar(a, b)


def mezclar(a, b):
    sale, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            sale.append(a[i])
            i += 1
        else:
            sale.append(b[j])
            j += 1
    return sale + a[i:] + b[j:]
# @fin

print(*ordenar([6, 3, 8, 1, 7, 2, 5, 4]))
