# @mostrar
def tramo(p, q):                                # calles en cuadrícula
    return abs(p[0] - q[0]) + abs(p[1] - q[1])


def largo(ruta):                                # ida y vuelta: del último al primero también
    return sum(tramo(ruta[i - 1], ruta[i]) for i in range(len(ruta)))


def a_la_mas_cercana(paradas):
    ruta, quedan = paradas[:1], paradas[1:]
    while quedan:
        p = min(quedan, key=lambda q: tramo(ruta[-1], q))
        quedan.remove(p)
        ruta.append(p)
    return ruta


def mejora(ruta):
    sigue = True
    while sigue:                                # hasta que ningún cambio ayude
        sigue = False
        for i in range(1, len(ruta) - 1):
            for j in range(i + 1, len(ruta)):
                otra = ruta[:i] + ruta[i:j + 1][::-1] + ruta[j + 1:]    # un trozo, al revés
                if largo(otra) < largo(ruta):
                    ruta, sigue = otra, True
    return ruta
# @fin

ruta = a_la_mas_cercana([(4, 4), (9, 3), (5, 1), (0, 2), (3, 1), (6, 2), (6, 1), (5, 0)])
print(largo(ruta), largo(mejora(ruta)))
