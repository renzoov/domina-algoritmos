# @mostrar
def mas_corto(xs, meta):
    izq = suma = 0
    mejor = len(xs) + 1                         # imposible: aún no hay ninguno
    for der, x in enumerate(xs):
        suma += x
        while suma >= meta:                     # mientras valga…
            mejor = min(mejor, der - izq + 1)   # …se apunta…
            suma -= xs[izq]                     # …y se intenta más corto
            izq += 1
    return mejor if mejor <= len(xs) else 0
# @fin

print(mas_corto([1, 4, 2, 5, 1, 3], 7))
print(mas_corto([1, 4, 2, 5, 1, 3], 100))
