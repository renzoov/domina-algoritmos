# @mostrar
def sin_repetir(t):
    ultima = {}                                 # dónde salió cada letra por última vez
    izq = desde = largo = 0
    for der, c in enumerate(t):
        if ultima.get(c, -1) >= izq:            # ya está dentro de la ventana
            izq = ultima[c] + 1                 # de un salto, justo detrás
        ultima[c] = der
        if der - izq + 1 > largo:
            desde, largo = izq, der - izq + 1
    return t[desde:desde + largo]
# @fin

print(sin_repetir("casablanca"))
