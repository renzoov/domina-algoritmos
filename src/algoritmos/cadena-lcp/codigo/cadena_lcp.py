# @mostrar
def lcp(t, sufijos):
    n = len(t)
    puesto = [0] * n
    for k, i in enumerate(sufijos):
        puesto[i] = k                       # en qué puesto quedó el sufijo i
    res, h = [0] * n, 0
    for i in range(n):                      # en el orden del texto, no en el del arreglo
        if puesto[i] == 0:
            h = 0                           # el primero no tiene anterior
            continue
        j = sufijos[puesto[i] - 1]          # el sufijo que va justo antes
        while i + h < n and j + h < n and t[i + h] == t[j + h]:
            h += 1
        res[puesto[i]] = h
        h = max(0, h - 1)                   # el siguiente comparte, como mínimo, una menos
    return res
# @fin

t = "banana"
print(*lcp(t, sorted(range(len(t)), key=lambda i: t[i:])))
