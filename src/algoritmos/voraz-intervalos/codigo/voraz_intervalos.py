# @mostrar
def une(ratos):
    unidos = []
    for inicio, fin in sorted(ratos):               # por su inicio
        if unidos and inicio <= unidos[-1][1]:
            unidos[-1][1] = max(unidos[-1][1], fin)     # se pega al último
        else:
            unidos.append([inicio, fin])            # hay un hueco: rato nuevo
    return [f"{a}-{b}" for a, b in unidos]
# @fin

xs = [[8, 10], [1, 3], [4, 5], [14, 16], [2, 6], [9, 12]]
print(*une(xs))
