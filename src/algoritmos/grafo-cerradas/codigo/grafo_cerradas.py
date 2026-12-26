# @mostrar
def islas(mapa, solo_interiores):
    m = [list(fila) for fila in mapa]           # una copia: se va a borrar
    alto, ancho = len(m), len(m[0])

    def hunde(f, c):
        if 0 <= f < alto and 0 <= c < ancho and m[f][c] == "1":
            m[f][c] = "0"
            for df, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                hunde(f + df, c + dc)
    casillas = [(f, c) for f in range(alto) for c in range(ancho)]
    if solo_interiores:
        for f, c in casillas:                   # primero, fuera las que tocan el borde
            if f in (0, alto - 1) or c in (0, ancho - 1):
                hunde(f, c)
    cuantas = 0
    for f, c in casillas:
        if m[f][c] == "1":                      # una que no se había visto
            cuantas += 1
            hunde(f, c)
    return cuantas
# @fin

mapa = ["0000011", "0110001", "0100100", "0000100", "1000000"]
print(islas(mapa, False), islas(mapa, True))
