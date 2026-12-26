# @mostrar
def mejor_suma(xs, k):
    suma = mejor = sum(xs[:k])                  # la primera ventana, entera
    for i in range(k, len(xs)):
        suma += xs[i] - xs[i - k]               # entra uno y sale otro
        mejor = max(mejor, suma)
    return mejor
# @fin

print(mejor_suma([2, 1, 5, 1, 3, 2], 3))
