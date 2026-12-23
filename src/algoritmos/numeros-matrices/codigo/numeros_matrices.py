# @mostrar
M = 1_000_000_007


def por(a, b):                      # dos matrices de 2 × 2
    return [[sum(a[f][k] * b[k][c] for k in range(2)) % M for c in range(2)] for f in range(2)]


def fibonacci(n):
    r = [[1, 0], [0, 1]]            # la que no cambia nada, como el 1
    b = [[1, 1], [1, 0]]            # un paso de Fibonacci
    while n:
        if n & 1:
            r = por(r, b)
        b = por(b, b)
        n >>= 1
    return r[0][1]
# @fin

print(fibonacci(10))
print(fibonacci(1000000000))
