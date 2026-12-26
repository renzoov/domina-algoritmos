# @mostrar
def seguidos(xs):
    mejor = 0
    for x in xs:                    # cada número puede ser el comienzo
        largo = 1
        while x + largo in xs:      # ¡esto recorre la lista entera!
            largo += 1
        mejor = max(mejor, largo)
    return mejor
# @fin

print(seguidos([8, 3, 20, 5, 4, 6]))
