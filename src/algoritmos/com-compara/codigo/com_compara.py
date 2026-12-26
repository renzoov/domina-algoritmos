# @mostrar
def lento(xs):                       # prueba todos los trozos: seguro que acierta
    return max(sum(xs[i:j]) for i in range(len(xs)) for j in range(i + 1, len(xs) + 1))

def rapido(xs):                      # el que quieres enviar
    mejor = actual = 0
    for x in xs:
        actual = max(actual + x, 0)
        mejor = max(mejor, actual)
    return mejor

def compara(s):
    for n in range(1, 7):            # primero, casos diminutos
        for _ in range(100):
            xs = []
            for _ in range(n):
                s = s * 48271 % 2147483647
                xs.append(s % 7 - 3)
            if lento(xs) != rapido(xs):
                return xs, lento(xs), rapido(xs)
# @fin

print(*(str(x).replace(" ", "") for x in compara(2026)))
