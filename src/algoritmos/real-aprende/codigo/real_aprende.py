# @mostrar
def aprende(xs, ys, pasos, ritmo=0.05):
    w = b = 0.0                                 # empieza sin saber nada
    for _ in range(pasos):
        errores = [w * x + b - y for x, y in zip(xs, ys)]       # cuánto se pasa en cada ejemplo
        baja_w = 2 * sum(e * x for e, x in zip(errores, xs)) / len(xs)
        baja_b = 2 * sum(errores) / len(xs)
        w -= ritmo * baja_w                     # un paso cuesta abajo
        b -= ritmo * baja_b
    return w, b
# @fin

for pasos in (10, 1000):
    w, b = aprende([1, 2, 3, 4], [3, 5, 7, 9], pasos)
    print(round(w * 100), round(b * 100))
