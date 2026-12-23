# @mostrar
def fib(n):
    apuntado = {}

    def calcula(k):
        if k < 2:
            return k
        if k not in apuntado:                               # la primera vez
            apuntado[k] = calcula(k - 1) + calcula(k - 2)
        return apuntado[k]                                  # las demás, se lee

    return calcula(n)
# @fin

print(fib(6))
print(fib(50))
