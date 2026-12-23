# @mostrar
class SumasPrefijo:
    def __init__(self, xs):
        self.p = [0]                    # p[i]: suma de los i primeros
        for x in xs:
            self.p.append(self.p[-1] + x)

    def suma(self, a, b):               # de a hasta b, los dos incluidos
        return self.p[b + 1] - self.p[a]
# @fin

s = SumasPrefijo([3, 1, 4, 1, 5, 9, 2, 6])
print(s.suma(2, 5))
print(s.suma(0, 7))
