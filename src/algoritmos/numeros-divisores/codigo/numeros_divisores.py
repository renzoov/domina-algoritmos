# @mostrar
def divisores(n):
    pequenos, grandes = [], []
    d = 1
    while d * d <= n:                   # hasta la raíz
        if n % d == 0:
            pequenos.append(d)
            if d * d != n:              # la raíz, una sola vez
                grandes.append(n // d)
        d += 1
    return pequenos + grandes[::-1]
# @fin

print(*divisores(36))
