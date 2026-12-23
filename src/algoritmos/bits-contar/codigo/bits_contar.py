# @mostrar
def cuenta_unos(x):             # ya hecho: x.bit_count()
    unos = 0
    while x:
        x &= x - 1              # apaga el último 1
        unos += 1
    return unos
# @fin

print(cuenta_unos(44))
print(cuenta_unos(255))
