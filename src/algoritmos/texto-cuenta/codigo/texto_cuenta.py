# @mostrar
def por_frecuencia(texto):
    veces = {}
    for c in texto:
        veces[c] = veces.get(c, 0) + 1                          # la primera vez, desde 0
    pares = sorted(veces.items(), key=lambda p: (-p[1], p[0]))  # más veces primero; si empatan, por letra
    return " ".join(f"{c}{n}" for c, n in pares)
# @fin

print(por_frecuencia("banana"))
