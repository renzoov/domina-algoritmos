# @mostrar
def baraja(xs, semilla):                    # en tu código: random.shuffle
    xs = xs[:]
    for i in range(len(xs) - 1, 0, -1):     # del final al principio
        semilla = semilla * 48271 % 2147483647      # el siguiente número
        j = semilla % (i + 1)               # un puesto de 0 a i
        xs[i], xs[j] = xs[j], xs[i]
    return xs
# @fin

xs = [1, 2, 3, 4, 5, 6]
print(*baraja(xs, 2026))
