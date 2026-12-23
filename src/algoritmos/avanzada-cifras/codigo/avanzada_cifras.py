# @mostrar
def sin_cuatro(n):
    libres, pegado = 0, True            # los que ya van por debajo, y si el límite sigue valiendo
    for cifra in map(int, str(n)):
        libres *= 9                     # a los libres les vale cualquiera menos el 4
        if pegado:
            libres += cifra - (cifra > 4)       # las menores que la del límite, sin el 4
        pegado = pegado and cifra != 4
    return libres + pegado              # el propio límite, si no lleva ningún 4
# @fin

print(sin_cuatro(2745))
print(sin_cuatro(1000000000))
