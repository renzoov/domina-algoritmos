# @mostrar
def comparar(a, b):
    corto = min(len(a), len(b))
    for i in range(corto):
        if a[i] != b[i]:
            return -1 if a[i] < b[i] else 1
    if len(a) == len(b):
        return 0
    return -1 if len(a) < len(b) else 1
# @fin

print(comparar("casa", "casco"), comparar("soldado", "sol"), comparar("luz", "luz"), comparar("10", "9"))
