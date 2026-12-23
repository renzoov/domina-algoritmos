# @mostrar
def potencia(base, n, m):           # ya hecho: pow(base, n, m)
    r = 1
    base %= m
    while n:
        if n & 1:                   # este bit de n hace falta
            r = r * base % m
        base = base * base % m      # la siguiente: al cuadrado
        n >>= 1
    return r
# @fin

print(potencia(7, 13, 11))
print(potencia(2, 1000000, 1000000007))
