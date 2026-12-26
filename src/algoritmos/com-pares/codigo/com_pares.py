# @mostrar
def pares(numeros, k):
    vistos = [0] * k                  # cuántos han pasado con cada resto
    total = 0
    for x in numeros:
        r = x % k
        total += vistos[(k - r) % k]  # los que completan a x
        vistos[r] += 1
    return total
# @fin

print(pares([3, 1, 4, 1, 5, 9, 2, 6], 5))
print(pares(range(1, 200001), 5))
