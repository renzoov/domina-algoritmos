# @mostrar
from math import log


def mezcla(texto):                              # un hash de 31 bits, bien revuelto
    h = 2026
    for letra in texto:
        h = (h * 48271 + ord(letra)) % 2147483647
    for _ in range(3):
        h = (h ^ (h >> 15)) * 48271 % 2147483647
    return h


def distintos(visitas, m=256):
    racha = [0] * m
    for v in visitas:
        h = mezcla(v)
        grupo, resto = h % m, h // m
        r = 1
        while resto % 2 == 0 and r < 24:        # ceros seguidos al final, más uno
            resto //= 2
            r += 1
        racha[grupo] = max(racha[grupo], r)     # solo se guarda la mejor racha
    total = 0.7183 * m * m / sum(2.0 ** -r for r in racha)
    vacios = racha.count(0)
    if total <= 2.5 * m and vacios:
        total = m * log(m / vacios)             # con pocos, se cuentan los grupos vacíos
    return round(total)
# @fin

print(*[distintos(f"visita{i % n}" for i in range(2 * n)) for n in (1000, 20000)])
