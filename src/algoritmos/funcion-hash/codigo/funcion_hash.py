# @mostrar
def casilla(texto, casillas):
    h = 0
    for c in texto:
        h = (h * 31 + ord(c)) % casillas
    return h
# @fin

print(casilla("amor", 101))
print(casilla("roma", 101))
