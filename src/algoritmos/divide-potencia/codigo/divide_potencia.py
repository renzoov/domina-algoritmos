# @mostrar
def potencia(base, n):
    if n == 0:
        return 1
    mitad = potencia(base, n // 2)          # una sola llamada
    cuadrado = mitad * mitad
    return cuadrado * base if n % 2 else cuadrado   # impar: falta una
# @fin

print(potencia(3, 13))
print(potencia(2, 20))
