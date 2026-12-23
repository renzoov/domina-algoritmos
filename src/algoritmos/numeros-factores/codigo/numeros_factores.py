# @mostrar
def factores(n):
    primos = []
    p = 2
    while p * p <= n:           # n va bajando, y la raíz también
        while n % p == 0:
            primos.append(p)
            n //= p
        p += 1
    if n > 1:
        primos.append(n)        # lo que queda es primo
    return primos
# @fin

print(*factores(360))
print(*factores(84))
