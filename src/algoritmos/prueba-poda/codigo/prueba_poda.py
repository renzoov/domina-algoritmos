# @mostrar
def grupos(numeros, meta):                  # todos positivos
    hallados = nodos = 0

    def probar(k, suma, resto):
        nonlocal hallados, nodos
        nodos += 1
        if suma == meta:
            hallados += 1
            return
        if suma > meta or suma + resto < meta:
            return                          # se pasó, o ya no llega: se corta
        x = numeros[k]
        probar(k + 1, suma + x, resto - x)  # con x
        probar(k + 1, suma, resto - x)      # sin x

    probar(0, 0, sum(numeros))
    return [hallados, nodos]
# @fin

xs = [7, 5, 4, 2]
print(*grupos(xs, 9))
