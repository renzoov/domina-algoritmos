# @mostrar
def trios(xs):
    xs, sale = sorted(xs), []
    for f in range(len(xs) - 2):                    # el primero, fijo
        if f > 0 and xs[f] == xs[f - 1]:
            continue                                # ya se probó con este valor
        i, j = f + 1, len(xs) - 1
        while i < j:
            suma = xs[f] + xs[i] + xs[j]
            if suma < 0:
                i += 1
            elif suma > 0:
                j -= 1
            else:
                sale.append((xs[f], xs[i], xs[j]))
                i += 1
                while i < j and xs[i] == xs[i - 1]:
                    i += 1                          # salta los iguales
                j -= 1
    return sale
# @fin

for t in trios([2, -1, 0, 1, -1, 2, -3]):
    print(*t)
