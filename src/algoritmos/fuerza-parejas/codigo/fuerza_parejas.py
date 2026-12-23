# @mostrar
def pareja(numeros, objetivo):
    n = len(numeros)
    for i in range(n):
        for j in range(i + 1, n):               # solo hacia la derecha: sin repetir parejas
            if numeros[i] + numeros[j] == objetivo:
                return [numeros[i], numeros[j]]
    return []                                   # se probaron todas: no existe
# @fin

xs = [2, 9, 5, 1, 7, 4]
print(*pareja(xs, 12))
