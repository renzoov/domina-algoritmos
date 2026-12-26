# @mostrar
VENTANA, MINIMO = 32, 3


def comprime(t):
    piezas, i = [], 0
    while i < len(t):
        mejor, atras = 0, 0
        for j in range(max(0, i - VENTANA), i):         # cada comienzo ya leído
            k = 0
            while i + k < len(t) and t[j + k] == t[i + k]:
                k += 1
            if k > mejor:
                mejor, atras = k, i - j
        if mejor >= MINIMO:
            piezas.append((atras, mejor))               # vuelve «atras» y copia «mejor»
            i += mejor
        else:
            piezas.append(t[i])                         # la letra tal cual
            i += 1
    return piezas


def descomprime(piezas):
    sale = []
    for p in piezas:
        if isinstance(p, str):
            sale.append(p)
        else:
            for _ in range(p[1]):
                sale.append(sale[-p[0]])                # de una en una: puede pisarse
    return "".join(sale)
# @fin

c = comprime("tres tristes tigres")
print("".join(p if isinstance(p, str) else f"({p[0]},{p[1]})" for p in c))
print(descomprime(c))
