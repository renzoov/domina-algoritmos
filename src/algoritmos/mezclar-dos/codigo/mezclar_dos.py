# @mostrar
def mezclar(a, b):
    sale = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:          # en un empate, primero el de a
            sale.append(a[i])
            i += 1
        else:
            sale.append(b[j])
            j += 1
    sale.extend(a[i:])            # solo una de las dos tiene algo
    sale.extend(b[j:])
    return sale
# @fin

print(*mezclar([2, 5, 8], [1, 4, 6, 9]))
