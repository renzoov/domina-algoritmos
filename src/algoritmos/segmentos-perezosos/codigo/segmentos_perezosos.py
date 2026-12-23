# @mostrar
class ArbolPerezoso:
    def __init__(self, xs):
        self.n = len(xs)
        self.t = [0] * (4 * self.n)         # sumas, ya al día
        self.pend = [0] * (4 * self.n)      # lo que falta pasar a los hijos
        for p, v in enumerate(xs):
            self.agrega(p, p, v)

    def aplica(self, i, largo, d):
        self.t[i] += d * largo
        self.pend[i] += d

    def baja(self, i, x, m, y):             # repartir lo pendiente
        self.aplica(2 * i, m - x + 1, self.pend[i])
        self.aplica(2 * i + 1, y - m, self.pend[i])
        self.pend[i] = 0

    def agrega(self, a, b, d):
        self.pon(a, b, d, 1, 0, self.n - 1)

    def pon(self, a, b, d, i, x, y):
        if y < a or b < x:
            return
        if a <= x and y <= b:               # dentro del todo: apuntar y parar
            self.aplica(i, y - x + 1, d)
            return
        m = (x + y) // 2
        self.baja(i, x, m, y)
        self.pon(a, b, d, 2 * i, x, m)
        self.pon(a, b, d, 2 * i + 1, m + 1, y)
        self.t[i] = self.t[2 * i] + self.t[2 * i + 1]

    def suma(self, a, b):
        return self.pide(a, b, 1, 0, self.n - 1)

    def pide(self, a, b, i, x, y):
        if y < a or b < x:
            return 0
        if a <= x and y <= b:
            return self.t[i]
        m = (x + y) // 2
        self.baja(i, x, m, y)               # antes de mirar a los hijos
        return self.pide(a, b, 2 * i, x, m) + self.pide(a, b, 2 * i + 1, m + 1, y)
# @fin

t = ArbolPerezoso([3, 1, 4, 1, 5, 9, 2, 6])
t.agrega(0, 3, 10)
print(t.suma(2, 5))
t.agrega(2, 7, 1)
print(t.suma(0, 7))
