# @mostrar
def llena(sacos, caben):                        # cada saco: [valor, kilos]
    total = 0
    for valor, kilos in sorted(sacos, key=lambda s: s[0] / s[1], reverse=True):
        lleva = min(kilos, caben)               # entero, o el trozo que quepa
        total += valor * lleva // kilos         # aquí sale exacto
        caben -= lleva
    return total
# @fin

xs = [[50, 5], [40, 2], [18, 6], [60, 4]]
print(llena(xs, 10))
