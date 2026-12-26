# @mostrar
def comprueba(numeros, grupo, objetivo):        # rápido: una pasada
    return sum(numeros[i] for i in grupo) == objetivo


def busca(numeros, objetivo):                   # lento: hasta 2^n grupos
    n = len(numeros)
    for m in range(2**n):                       # cada número en binario es un grupo
        grupo = [i for i in range(n) if m >> i & 1]
        if comprueba(numeros, grupo, objetivo):
            return grupo, m + 1
    return None, 2**n
# @fin

xs = [14, 23, 8, 31, 17, 42, 5, 29]
grupo, probados = busca(xs, 130)
print(*[xs[i] for i in grupo])
print(probados)
print("si" if comprueba(xs, grupo, 130) else "no")
