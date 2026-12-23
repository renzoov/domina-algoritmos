# @mostrar
def casas(monedas):
    mejor = []                                      # mejor[i]: usando solo las casas 0 a i
    for i, hay in enumerate(monedas):
        sin_ella = mejor[i - 1] if i > 0 else 0
        con_ella = hay + (mejor[i - 2] if i > 1 else 0)
        mejor.append(max(sin_ella, con_ella))
    return mejor
# @fin

xs = [6, 7, 1, 3, 8, 2, 4]
print(*casas(xs))
