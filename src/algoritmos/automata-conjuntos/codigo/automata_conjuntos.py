# @mostrar
FLECHAS = {(0, "a"): [0, 1], (0, "b"): [0], (1, "b"): [2]}      # con la a, del 0 salen dos
FINAL = 2


def avanza(estados, c):                     # todos los sitios donde se puede estar
    return frozenset(h for e in estados for h in FLECHAS.get((e, c), []))


def acepta(texto):
    estados = frozenset([0])
    for c in texto:
        estados = avanza(estados, c)
    return FINAL in estados                 # basta con que uno acepte


def determinista():                         # cada conjunto distinto será un estado
    vistos, por_ver = {frozenset([0])}, [frozenset([0])]
    while por_ver:
        s = por_ver.pop()
        for c in "ab":
            t = avanza(s, c)
            if t not in vistos:
                vistos.add(t)
                por_ver.append(t)
    return len(vistos)
# @fin

print("si" if acepta("aab") else "no")
print("si" if acepta("aba") else "no")
print(determinista())
