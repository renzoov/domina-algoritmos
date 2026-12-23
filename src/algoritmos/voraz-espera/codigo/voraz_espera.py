# @mostrar
def espera(minutos):
    total = reloj = 0
    for m in minutos:
        total += reloj          # lo que ha esperado esta persona
        reloj += m
    return total
# @fin

xs = [6, 1, 4, 2]
ys = [1, 2, 4, 6]
print(espera(xs))
print(espera(ys))
