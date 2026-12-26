# @mostrar
class PilaMin:
    def __init__(self):
        self.xs = []                            # parejas: valor y mínimo hasta ahí

    def poner(self, x):
        self.xs.append((x, min(x, self.xs[-1][1]) if self.xs else x))

    def quitar(self):
        return self.xs.pop()[0]


class ColaMin:
    def __init__(self):
        self.entra, self.sale = PilaMin(), PilaMin()

    def poner(self, x):
        self.entra.poner(x)

    def quitar(self):
        if not self.sale.xs:                    # se da la vuelta solo cuando hace falta
            while self.entra.xs:
                self.sale.poner(self.entra.quitar())
        return self.sale.quitar()

    def minimo(self):
        return min(p.xs[-1][1] for p in (self.entra, self.sale) if p.xs)
# @fin

c = ColaMin()
for x in (5, 3, 4):
    c.poner(x)
print(c.minimo())
print(c.quitar(), c.quitar())
print(c.minimo())
