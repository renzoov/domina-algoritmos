# @mostrar
def horas_con(pilas, k):
    # (p + k - 1) // k es p / k redondeado hacia arriba
    return sum((p + k - 1) // k for p in pilas)


def platos_por_hora(pilas, horas):
    izq, der = 1, max(pilas)
    while izq <= der:
        k = (izq + der) // 2
        if horas_con(pilas, k) <= horas:
            der = k - 1      # llega: prueba con menos
        else:
            izq = k + 1      # no llega: hace falta más
    return izq
# @fin

print(platos_por_hora([3, 6, 7, 10], 8))
print(platos_por_hora([3, 6, 7, 10], 4))
