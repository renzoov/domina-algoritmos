# @mostrar
def mezcla(a, n, b):                    # a tiene n datos, y detrás hueco para b
    i, j = n - 1, len(b) - 1
    for k in range(len(a) - 1, -1, -1):         # se escribe desde el final
        if j < 0:
            break                               # lo que queda de a ya está en su sitio
        if i >= 0 and a[i] > b[j]:
            a[k] = a[i]
            i -= 1
        else:
            a[k] = b[j]
            j -= 1
# @fin

a = [1, 4, 7, 0, 0, 0]
mezcla(a, 3, [2, 5, 6])
print(*a)
