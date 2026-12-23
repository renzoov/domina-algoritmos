# @mostrar
def lenta(xs):                          # la mayor suma de dos: prueba todas las parejas
    return max(xs[i] + xs[j] for i in range(len(xs)) for j in range(i))


def rapida(xs):                         # se queda con los dos mayores. Tiene un fallo
    primero = segundo = 0
    for x in xs:
        if x > primero:
            primero, segundo = x, primero
        elif x > segundo:
            segundo = x
    return primero + segundo


def busca_fallo():
    for a in range(-1, 3):              # todos los casos pequeños
        for b in range(-1, 3):
            for xs in [[a, b], [a, b, 0], [a, b, 1]]:
                if lenta(xs) != rapida(xs):
                    return xs
    return []
# @fin

print(*busca_fallo())
