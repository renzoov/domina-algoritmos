# @mostrar
def cambio(monedas, falta):             # monedas de mayor a menor
    devueltas = []
    for m in monedas:
        while falta >= m:               # mientras quepa la más grande
            devueltas.append(m)
            falta -= m
    return devueltas
# @fin

xs = [50, 20, 10, 5, 2, 1]
ys = [4, 3, 1]
print(*cambio(xs, 88))
print(*cambio(ys, 6))
