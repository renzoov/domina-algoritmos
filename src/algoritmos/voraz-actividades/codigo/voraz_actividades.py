# @mostrar
def elige(charlas):
    elegidas = []
    libre = 0                                           # desde cuándo estás libre
    for inicio, fin in sorted(charlas, key=lambda c: c[1]):     # la que antes acaba
        if inicio >= libre:
            elegidas.append(f"{inicio}-{fin}")
            libre = fin
    return elegidas
# @fin

xs = [[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]]
print(*elige(xs))
