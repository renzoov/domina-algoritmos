# @mostrar
def tabla(patron):
    b = [0] * len(patron)               # b[i]: el borde más largo de patron[0..i]
    k = 0
    for i in range(1, len(patron)):
        while k > 0 and patron[i] != patron[k]:
            k = b[k - 1]                # no sigue: se prueba un borde más corto
        if patron[i] == patron[k]:
            k += 1
        b[i] = k
    return b


def buscar(texto, patron):
    b, k = tabla(patron), 0             # k: cuántas letras del patrón ya coinciden
    donde = []
    for i, c in enumerate(texto):       # i nunca retrocede
        while k > 0 and c != patron[k]:
            k = b[k - 1]
        if c == patron[k]:
            k += 1
        if k == len(patron):
            donde.append(i - k + 1)
            k = b[k - 1]                # se sigue buscando
    return donde
# @fin

print(*tabla("ABABC"))
print(*buscar("ABABABC", "ABABC"))
