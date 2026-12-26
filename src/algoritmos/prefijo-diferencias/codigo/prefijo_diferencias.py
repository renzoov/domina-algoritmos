# @mostrar
def aplica(n, cambios):
    d = [0] * (n + 1)                   # un hueco más, para los que llegan al final
    for desde, hasta, x in cambios:
        d[desde] += x                   # aquí empieza
        d[hasta + 1] -= x               # aquí ya no
    for i in range(1, n):
        d[i] += d[i - 1]                # sumas de prefijos: cada uno, con todo lo anterior
    return d[:n]
# @fin

print(*aplica(6, [(1, 3, 2), (2, 5, 3), (0, 1, -1)]))
