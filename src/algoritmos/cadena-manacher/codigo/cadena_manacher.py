# @mostrar
def palindromo_mas_largo(texto):
    t = "|" + "|".join(texto) + "|"             # con separadores, todos tienen una letra en el centro
    r = [0] * len(t)                            # r[i]: cuánto crece desde i hacia cada lado
    centro = der = 0                            # el palíndromo que llega más a la derecha
    for i in range(len(t)):
        if i < der:
            r[i] = min(der - i, r[2 * centro - i])      # lo que dice su espejo
        while i - r[i] - 1 >= 0 and i + r[i] + 1 < len(t) and t[i - r[i] - 1] == t[i + r[i] + 1]:
            r[i] += 1
        if i + r[i] > der:
            centro, der = i, i + r[i]
    m = max(range(len(t)), key=lambda i: r[i])
    return texto[(m - r[m]) // 2:(m + r[m]) // 2]
# @fin

print(palindromo_mas_largo("bananas"))
print(palindromo_mas_largo("xnoonz"))
