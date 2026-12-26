# @mostrar
class Aplanador:
    def __init__(self, cosas):
        self.pila = [iter(cosas)]           # por dónde va en cada nivel
        self.listo = None                   # el siguiente, si ya se ha buscado

    def hay_mas(self):
        while self.listo is None and self.pila:
            cosa = next(self.pila[-1], None)
            if cosa is None:
                self.pila.pop()             # este nivel se ha acabado
            elif isinstance(cosa, list):
                self.pila.append(iter(cosa))    # un nivel más adentro
            else:
                self.listo = cosa
        return self.listo is not None

    def siguiente(self):
        if not self.hay_mas():
            raise StopIteration
        x, self.listo = self.listo, None
        return x
# @fin

it = Aplanador([1, [2, [3]], [], 4])
sale = []
while it.hay_mas():
    sale.append(it.siguiente())
print(*sale)
