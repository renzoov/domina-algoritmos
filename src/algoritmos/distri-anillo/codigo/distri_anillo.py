# @mostrar
from bisect import bisect_left, insort


def mezcla(texto):                              # un hash de 31 bits, bien revuelto
    h = 2026
    for letra in texto:
        h = (h * 48271 + ord(letra)) % 2147483647
    for _ in range(3):
        h = (h ^ (h >> 15)) * 48271 % 2147483647
    return h


class Anillo:
    def __init__(self, copias=100):
        self.copias, self.puntos = copias, []   # parejas (sitio, servidor), en orden

    def llega(self, servidor):
        for i in range(self.copias):            # cada servidor, en muchos sitios
            insort(self.puntos, (mezcla(f"{servidor}#{i}"), servidor))

    def de_quien(self, clave):                  # el primer punto siguiendo el círculo
        i = bisect_left(self.puntos, (mezcla(clave), ""))
        return self.puntos[i % len(self.puntos)][1]
# @fin

claves = [f"clave{i}" for i in range(1000)]
anillo = Anillo()
for s in "ABCD":
    anillo.llega(s)
antes = [anillo.de_quien(c) for c in claves]
anillo.llega("E")
con_resto = sum(mezcla(c) % 4 != mezcla(c) % 5 for c in claves)
con_anillo = sum(anillo.de_quien(c) != a for c, a in zip(claves, antes))
print(con_resto, con_anillo)
