# @mostrar
def voraz(monte):                       # los hijos de i son 2i + 1 y 2i + 2
    i, total = 0, monte[0]
    while 2 * i + 2 < len(monte):
        izq, der = 2 * i + 1, 2 * i + 2
        i = izq if monte[izq] >= monte[der] else der    # el mayor de los dos que ve
        total += monte[i]
    return total


def mejor(monte, i):                    # prueba los dos lados hasta el final
    if i >= len(monte):
        return 0
    return monte[i] + max(mejor(monte, 2 * i + 1), mejor(monte, 2 * i + 2))
# @fin

xs = [5, 9, 4, 1, 2, 3, 20]
print(voraz(xs))
print(mejor(xs, 0))
