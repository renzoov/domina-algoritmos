# @mostrar
def ordenar(lista, tope=100):
    n = len(lista)
    cubetas = [[] for _ in range(n)]
    for x in lista:
        cubetas[x * n // tope].append(x)    # de 0 a n - 1
    sale = []
    for c in cubetas:
        sale.extend(sorted(c))              # son muy pocos
    return sale
# @fin

print(*ordenar([42, 7, 58, 31, 49, 12, 85, 37]))
