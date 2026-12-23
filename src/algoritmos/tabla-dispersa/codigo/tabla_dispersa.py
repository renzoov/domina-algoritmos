# @mostrar
class TablaDispersa:
    def __init__(self, xs):
        self.t = [xs]                   # t[k][i]: mínimo de 2^k desde i
        w = 1
        while 2 * w <= len(xs):
            u = self.t[-1]
            self.t.append([min(u[i], u[i + w]) for i in range(len(xs) - 2 * w + 1)])
            w *= 2

    def minimo(self, a, b):
        k = (b - a + 1).bit_length() - 1    # la mayor potencia que cabe
        return min(self.t[k][a], self.t[k][b - 2 ** k + 1])
# @fin

t = TablaDispersa([5, 2, 4, 7, 1, 3, 6])
print(t.minimo(0, 3))
print(t.minimo(1, 6))
print(t.minimo(2, 3))
