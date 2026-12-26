# @mostrar
def comparaciones(xs, al_azar):
    xs, semilla, cuenta = xs[:], 2026, 0
    pendientes = [(0, len(xs) - 1)]             # una pila en vez de recursión: aquí se haría muy honda
    while pendientes:
        a, b = pendientes.pop()
        if a >= b:
            continue
        if al_azar:
            semilla = semilla * 48271 % 2147483647
            j = a + semilla % (b - a + 1)       # cualquiera del tramo, al final
            xs[j], xs[b] = xs[b], xs[j]
        corte = a
        for i in range(a, b):
            cuenta += 1
            if xs[i] < xs[b]:
                xs[i], xs[corte] = xs[corte], xs[i]
                corte += 1
        xs[corte], xs[b] = xs[b], xs[corte]
        pendientes += [(a, corte - 1), (corte + 1, b)]
    return cuenta
# @fin

xs = list(range(1000))
print(comparaciones(xs, False), comparaciones(xs, True))
