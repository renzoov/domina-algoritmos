# @mostrar
def camaras(calles):
    puestas = set()
    for a, b in calles:
        if a not in puestas and b not in puestas:       # calle sin vigilar
            puestas |= {a, b}                           # en las dos puntas
    return puestas
# @fin

print(*sorted(camaras([(0, 1), (0, 2), (0, 3), (3, 4), (3, 5), (5, 6)])))
