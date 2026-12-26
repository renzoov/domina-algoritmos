# @mostrar
BASE, M = 256, 1_000_003


class Huellas:
    def __init__(self, t):
        self.h, self.pot = [0], [1]         # h[i]: huella de las i primeras letras
        for c in t:
            self.h.append((self.h[-1] * BASE + ord(c)) % M)
            self.pot.append(self.pot[-1] * BASE % M)

    def tramo(self, i, j):                  # huella de t[i..j), sin mirar las letras
        return (self.h[j] - self.h[i] * self.pot[j - i]) % M
# @fin

x = Huellas("banana")
print("si" if x.tramo(1, 4) == x.tramo(3, 6) else "no")
print("si" if x.tramo(0, 3) == x.tramo(1, 4) else "no")
