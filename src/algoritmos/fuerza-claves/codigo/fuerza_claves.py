# @mostrar
def claves(letras, largo):
    todas = []
    for n in range(len(letras) ** largo):       # una opción por número
        clave = ""
        for _ in range(largo):
            clave = letras[n % len(letras)] + clave     # la última cifra
            n //= len(letras)                           # y se quita
        todas.append(clave)
    return todas
# @fin

xs = ["a", "b", "c"]
print(*claves(xs, 2))
