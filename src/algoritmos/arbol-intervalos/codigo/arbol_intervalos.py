# @mostrar
class ArbolIntervalos:
    def __init__(self, citas):
        self.c = sorted(citas)              # por inicio
        self.tope = [0] * len(citas)        # el final más tardío del subárbol
        self.prepara(0, len(citas) - 1)

    def prepara(self, x, y):                # la raíz del tramo es el medio
        if x > y:
            return float("-inf")
        m = (x + y) // 2
        self.tope[m] = max(self.c[m][1], self.prepara(x, m - 1), self.prepara(m + 1, y))
        return self.tope[m]

    def chocan(self, a, b):
        return self.cuenta(a, b, 0, len(self.c) - 1)

    def cuenta(self, a, b, x, y):
        if x > y:
            return 0
        m = (x + y) // 2
        if self.tope[m] < a:                # aquí todo acaba antes
            return 0
        n = self.cuenta(a, b, x, m - 1)
        ini, fin = self.c[m]
        if ini <= b:                        # si no, a la derecha tampoco
            if fin >= a:
                n += 1
            n += self.cuenta(a, b, m + 1, y)
        return n
# @fin

t = ArbolIntervalos([[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]])
print(t.chocan(6, 7))
print(t.chocan(4, 4))
print(t.chocan(13, 13))
