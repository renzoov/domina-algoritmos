# @mostrar
def corta(precios):                         # precios[k]: lo que vale un trozo de k + 1 metros
    mejor, primero = [0], [0]
    for largo in range(1, len(precios) + 1):
        opciones = [(precios[t - 1] + mejor[largo - t], -t) for t in range(1, largo + 1)]
        valor, t = max(opciones)            # si empatan, el trozo más corto
        mejor.append(valor)
        primero.append(-t)                  # se apunta el primer corte
    salida, queda = [mejor[-1]], len(precios)
    while queda > 0:
        salida.append(primero[queda])
        queda -= primero[queda]
    return salida
# @fin

ps = [1, 5, 8, 9, 10, 17, 17, 20]
print(*corta(ps))
