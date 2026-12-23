# @mostrar
def es_potencia(x):
    return x > 0 and x & (x - 1) == 0       # un solo 1


def siguiente(x):                           # la menor potencia de dos que llega a x
    p = 1
    while p < x:
        p <<= 1                             # el doble
    return p
# @fin

print("si" if es_potencia(64) else "no")
print("si" if es_potencia(40) else "no")
print(siguiente(40))
