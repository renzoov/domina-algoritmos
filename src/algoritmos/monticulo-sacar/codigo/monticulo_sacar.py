# @mostrar
class Monticulo:
    def __init__(self, datos):
        self.datos = datos      # ya cumple la regla

    def sacar(self):
        d = self.datos
        menor, ultimo = d[0], d.pop()
        if d:
            d[0] = ultimo       # el último tapa el hueco
            self.hundir(0)
        return menor

    def hundir(self, i):
        d, n = self.datos, len(self.datos)
        while 2 * i + 1 < n:
            h = 2 * i + 1
            if h + 1 < n and d[h + 1] < d[h]:
                h += 1          # el menor de los dos hijos
            if d[i] <= d[h]:
                break
            d[i], d[h] = d[h], d[i]
            i = h
# @fin

m = Monticulo([1, 4, 2, 9, 5, 7, 3])
print(m.sacar())
print(m.sacar())
print(m.sacar())
print(*m.datos)
