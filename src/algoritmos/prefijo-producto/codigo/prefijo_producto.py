# @mostrar
def menos_uno(xs):
    sale = [1] * len(xs)
    antes = 1
    for i in range(len(xs)):
        sale[i] = antes                 # producto de los de su izquierda
        antes *= xs[i]
    despues = 1
    for i in range(len(xs) - 1, -1, -1):
        sale[i] *= despues              # por el de los de su derecha
        despues *= xs[i]
    return sale
# @fin

print(*menos_uno([2, 3, 4, 5]))
