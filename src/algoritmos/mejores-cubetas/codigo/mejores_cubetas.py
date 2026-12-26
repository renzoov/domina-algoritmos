# @mostrar
from collections import Counter


def mas_frecuentes(xs, k):
    cubetas = [[] for _ in range(len(xs) + 1)]  # cubetas[v]: los que salen v veces
    for x, veces in Counter(xs).items():
        cubetas[veces].append(x)
    sale = []
    for cubeta in reversed(cubetas):            # de más veces a menos
        for x in cubeta:
            if len(sale) == k:
                return sale
            sale.append(x)
    return sale
# @fin

print(*mas_frecuentes([5, 3, 5, 9, 3, 5, 7], 2))
