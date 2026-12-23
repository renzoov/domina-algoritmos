# @mostrar
def contar(lista):
    """Devuelve la lista en orden y cuántas inversiones tenía."""
    if len(lista) < 2:
        return lista, 0
    medio = len(lista) // 2
    a, en_a = contar(lista[:medio])
    b, en_b = contar(lista[medio:])
    sale, total, i, j = [], en_a + en_b, 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            sale.append(a[i])
            i += 1
        else:
            sale.append(b[j])
            j += 1
            total += len(a) - i    # adelanta a todos los que quedan en a
    return sale + a[i:] + b[j:], total
# @fin

print(contar([5, 2, 4, 1, 3])[1])
print(contar([1, 2, 3])[1])
