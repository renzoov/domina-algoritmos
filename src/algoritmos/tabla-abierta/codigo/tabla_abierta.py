# @mostrar
LIBRE, BORRADA = -1, -2    # las llaves son 0 o más


class Conjunto:
    def __init__(self, casillas):
        self.datos = [LIBRE] * casillas

    def buscar(self, llave):
        n = len(self.datos)
        for i in range(n):
            c = (llave + i) % n
            if self.datos[c] == llave:
                return c
            if self.datos[c] == LIBRE:
                return -1            # aquí se corta el camino
        return -1

    def meter(self, llave):
        if self.buscar(llave) >= 0:
            return True
        n = len(self.datos)
        for i in range(n):
            c = (llave + i) % n
            if self.datos[c] < 0:    # libre o borrada
                self.datos[c] = llave
                return True
        return False                 # está llena

    def borrar(self, llave):
        c = self.buscar(llave)
        if c >= 0:
            self.datos[c] = BORRADA
# @fin

tabla = Conjunto(7)
for n in [10, 17, 4]:
    tabla.meter(n)
tabla.borrar(17)
print("si" if tabla.buscar(4) >= 0 else "no")
print("si" if tabla.buscar(17) >= 0 else "no")
