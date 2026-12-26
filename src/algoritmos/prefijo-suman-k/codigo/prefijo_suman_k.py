# @mostrar
def cuantos(xs, k):
    vistos = {0: 1}                         # antes de empezar, la suma es 0
    suma = total = 0
    for x in xs:
        suma += x
        total += vistos.get(suma - k, 0)    # comienzos que dejan justo k
        vistos[suma] = vistos.get(suma, 0) + 1
    return total
# @fin

print(cuantos([2, 3, -1, 4, 1, -2], 4))
