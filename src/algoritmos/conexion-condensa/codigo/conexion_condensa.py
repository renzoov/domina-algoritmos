# @mostrar
def condensa(red, grupo):
    flechas = {}                        # un diccionario recuerda el orden y no repite
    for a in range(len(red)):
        for b in red[a]:
            if grupo[a] != grupo[b]:    # las de dentro de un grupo sobran
                flechas[f"{grupo[a]}-{grupo[b]}"] = True
    return list(flechas)
# @fin

g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]]
c = [0, 0, 0, 1, 1, 1, 2, 2]
print(*condensa(g, c))
