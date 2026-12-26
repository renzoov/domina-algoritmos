# @mostrar
def mas_largo(xs, limite):
    izq = suma = mejor = 0
    for der, x in enumerate(xs):
        suma += x                               # entra uno por la derecha
        while suma > limite:                    # mientras no valga…
            suma -= xs[izq]                     # …sale uno por la izquierda
            izq += 1
        mejor = max(mejor, der - izq + 1)       # aquí la ventana siempre vale
    return mejor
# @fin

print(mas_largo([3, 1, 2, 1, 4, 1, 1], 7))
