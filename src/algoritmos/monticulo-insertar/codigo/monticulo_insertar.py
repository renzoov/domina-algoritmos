# @mostrar
class Monticulo:
    def __init__(self):
        self.datos = []

    def meter(self, x):
        d = self.datos
        d.append(x)             # al final, para no dejar huecos
        i = len(d) - 1
        while i > 0:
            padre = (i - 1) // 2
            if d[padre] <= d[i]:
                break           # ya está en su sitio
            d[i], d[padre] = d[padre], d[i]
            i = padre
# @fin

m = Monticulo()
m.meter(5)
m.meter(9)
m.meter(4)
m.meter(1)
m.meter(2)
print(*m.datos)
