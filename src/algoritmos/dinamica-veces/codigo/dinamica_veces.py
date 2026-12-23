# @mostrar
def veces(n):
    cuenta = [0] * (n + 1)

    def fib(k):                     # fib tal como se define, sin memoria
        cuenta[k] += 1
        if k < 2:
            return k
        return fib(k - 1) + fib(k - 2)

    fib(n)
    return cuenta
# @fin

print(*veces(6))
