# @mostrar
def karatsuba(x, y):
    if x < 10 or y < 10:
        return x * y                            # una cifra: tabla de multiplicar
    corte = 10 ** (max(len(str(x)), len(str(y))) // 2)
    a, b = divmod(x, corte)                     # x = a · corte + b
    c, d = divmod(y, corte)
    altas = karatsuba(a, c)
    bajas = karatsuba(b, d)
    medio = karatsuba(a + b, c + d) - altas - bajas     # el tercer producto
    return altas * corte * corte + medio * corte + bajas
# @fin

print(karatsuba(1234, 5678))
