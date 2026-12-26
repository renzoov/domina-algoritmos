# @mostrar
def mezcla(texto):                              # un hash de 31 bits, bien revuelto
    h = 2026
    for letra in texto:
        h = (h * 48271 + ord(letra)) % 2147483647
    for _ in range(3):
        h = (h ^ (h >> 15)) * 48271 % 2147483647
    return h


class CountMin:
    def __init__(self, ancho):
        self.filas = [(k, [0] * ancho) for k in (48271, 69621, 16807)]

    def casilla(self, x, k, fila):              # cada fila mezcla a su manera
        return mezcla(x) * k % 2147483647 % len(fila)

    def pasa(self, x):
        for k, fila in self.filas:
            fila[self.casilla(x, k, fila)] += 1

    def veces(self, x):                         # la que menos se ha mezclado con otros
        return min(fila[self.casilla(x, k, fila)] for k, fila in self.filas)
# @fin

c = CountMin(6)
for x in "sol sol mar sol luz mar sol pez rio sol flor mar".split():
    c.pasa(x)
print(*[c.veces(x) for x in ("sol", "mar", "luz", "nube")])
