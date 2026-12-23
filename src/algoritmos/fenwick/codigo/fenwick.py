# @mostrar
class Fenwick:
    def __init__(self, xs):
        self.t = [0] * (len(xs) + 1)    # la casilla 0 no se usa
        for i, x in enumerate(xs):
            self.agrega(i + 1, x)

    def agrega(self, i, d):             # posiciones desde 1
        while i < len(self.t):
            self.t[i] += d
            i += i & -i                 # el siguiente que contiene a i

    def primeros(self, i):              # suma de los i primeros
        s = 0
        while i > 0:
            s += self.t[i]
            i -= i & -i                 # quitar el último 1
        return s
# @fin

f = Fenwick([3, 1, 4, 1, 5, 9, 2, 6])
print(f.primeros(6))
f.agrega(3, 10)
print(f.primeros(6))
print(f.primeros(2))
