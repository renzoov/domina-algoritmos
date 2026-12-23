# @mostrar
class ArbolSuma:
    def __init__(self, xs):
        self.n = len(xs)
        self.t = [0] * (4 * self.n)
        self.construye(xs, 1, 0, self.n - 1)

    def construye(self, xs, i, x, y):       # el nodo i resume de x a y
        if x == y:
            self.t[i] = xs[x]
            return
        m = (x + y) // 2
        self.construye(xs, 2 * i, x, m)
        self.construye(xs, 2 * i + 1, m + 1, y)
        self.t[i] = self.t[2 * i] + self.t[2 * i + 1]

    def suma(self, a, b):
        return self.pide(a, b, 1, 0, self.n - 1)

    def pide(self, a, b, i, x, y):
        if y < a or b < x:                  # fuera del todo
            return 0
        if a <= x and y <= b:               # dentro del todo
            return self.t[i]
        m = (x + y) // 2                    # a medias: bajar
        return self.pide(a, b, 2 * i, x, m) + self.pide(a, b, 2 * i + 1, m + 1, y)

    def cambia(self, p, v):
        self.pon(p, v, 1, 0, self.n - 1)

    def pon(self, p, v, i, x, y):
        if x == y:
            self.t[i] = v
            return
        m = (x + y) // 2
        if p <= m:
            self.pon(p, v, 2 * i, x, m)
        else:
            self.pon(p, v, 2 * i + 1, m + 1, y)
        self.t[i] = self.t[2 * i] + self.t[2 * i + 1]   # rehacer al volver
# @fin

t = ArbolSuma([3, 1, 4, 1, 5, 9, 2, 6])
print(t.suma(2, 6))
t.cambia(4, 0)
print(t.suma(2, 6))
