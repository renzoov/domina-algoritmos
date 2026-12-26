# @mostrar
def siguiente_mayor(xs):
    sale = [-1] * len(xs)                   # -1: no hay ninguno
    esperan = []                            # posiciones que aún no lo han encontrado
    for i, x in enumerate(xs):
        while esperan and xs[esperan[-1]] < x:
            sale[esperan.pop()] = x         # x es la respuesta que esperaba
        esperan.append(i)
    return sale
# @fin

print(*siguiente_mayor([2, 1, 5, 3, 4]))
