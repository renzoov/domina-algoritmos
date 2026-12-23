# @mostrar
class Tiempos:
    def __init__(self, red):
        self.entra = [0] * len(red)
        self.sale = [0] * len(red)
        self.reloj = 0
        self._baja(red, 0)

    def _baja(self, red, nodo):
        self.reloj += 1
        self.entra[nodo] = self.reloj       # al llegar
        for v in red[nodo]:
            if not self.entra[v]:
                self._baja(red, v)
        self.reloj += 1
        self.sale[nodo] = self.reloj        # al irse

    def dentro(self, a, b):                 # ¿b cuelga de a?
        return self.entra[a] < self.entra[b] and self.sale[b] < self.sale[a]
# @fin

g = [[1, 2], [3, 4], [5], [], [], []]
t = Tiempos(g)
print("si" if t.dentro(1, 4) else "no")
print("si" if t.dentro(2, 4) else "no")
print("si" if t.dentro(0, 5) else "no")
