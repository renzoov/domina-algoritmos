# @mostrar
def mas_agua(paredes):
    i, j, mejor = 0, len(paredes) - 1, 0
    while i < j:
        baja = min(paredes[i], paredes[j])      # el agua llega a la más baja
        mejor = max(mejor, baja * (j - i))
        if paredes[i] < paredes[j]:
            i += 1                              # la baja ya no puede dar más
        else:
            j -= 1
    return mejor
# @fin

print(mas_agua([3, 7, 2, 5, 4, 6, 1]))
