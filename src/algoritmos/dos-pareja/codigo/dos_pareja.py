# @mostrar
def pareja(xs, meta):
    i, j = 0, len(xs) - 1
    while i < j:                        # dos elementos distintos
        suma = xs[i] + xs[j]
        if suma == meta:
            return i, j
        if suma < meta:
            i += 1                      # falta: el pequeño no sirve con nadie
        else:
            j -= 1                      # sobra: el grande no sirve con nadie
    return None
# @fin

for meta in [10, 20]:
    r = pareja([1, 3, 4, 6, 8, 11], meta)
    print(*r if r else ["no"])
