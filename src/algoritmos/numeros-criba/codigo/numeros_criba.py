# @mostrar
def criba(n):
    primo = [True] * (n + 1)
    primos = []
    for p in range(2, n + 1):
        if primo[p]:
            primos.append(p)
            for m in range(p * p, n + 1, p):    # lo de antes ya está tachado
                primo[m] = False
    return primos
# @fin

print(*criba(50))
