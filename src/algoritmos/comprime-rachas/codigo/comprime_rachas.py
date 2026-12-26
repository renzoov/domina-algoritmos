# @mostrar
def comprime(t):
    piezas, i = [], 0
    while i < len(t):
        j = i
        while j < len(t) and t[j] == t[i]:
            j += 1                          # la racha sigue
        piezas.append(f"{j - i}{t[i]}")     # cuántas y cuál
        i = j
    return "".join(piezas)


def descomprime(c):
    piezas, veces = [], 0
    for x in c:
        if x.isdigit():
            veces = veces * 10 + int(x)     # puede tener varias cifras
        else:
            piezas.append(x * veces)
            veces = 0
    return "".join(piezas)
# @fin

c = comprime(".....##....#")
print(c)
print(descomprime(c))
