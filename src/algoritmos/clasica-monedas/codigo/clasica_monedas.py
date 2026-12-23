# @mostrar
def minimas(monedas, total):            # -1 si no se puede
    d = [0] + [total + 1] * total       # total + 1 hace de «imposible»
    for i in range(1, total + 1):
        for m in monedas:
            if m <= i:
                d[i] = min(d[i], 1 + d[i - m])      # la última moneda fue m
    return d[total] if d[total] <= total else -1


def maneras(monedas, total):
    d = [1] + [0] * total
    for m in monedas:                   # primero las monedas: así 1+3 y 3+1 son la misma
        for i in range(m, total + 1):
            d[i] += d[i - m]
    return d[total]
# @fin

ms = [1, 3, 4]
print(minimas(ms, 6))
print(maneras(ms, 6))
