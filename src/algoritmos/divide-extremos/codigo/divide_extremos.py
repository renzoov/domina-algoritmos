# @mostrar
def extremos(xs, desde, hasta):
    if desde == hasta:                                  # un solo número: respuesta inmediata
        return [xs[desde], xs[desde]]
    medio = (desde + hasta) // 2                        # 1. partir
    menor_a, mayor_a = extremos(xs, desde, medio)       # 2. resolver cada mitad
    menor_b, mayor_b = extremos(xs, medio + 1, hasta)
    return [min(menor_a, menor_b), max(mayor_a, mayor_b)]   # 3. juntar
# @fin

xs = [7, 2, 9, 4, 1, 8, 6, 3]
print(*extremos(xs, 0, 7))
