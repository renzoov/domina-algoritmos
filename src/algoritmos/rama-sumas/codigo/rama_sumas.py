# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der


def caminos(raiz, k):
    vistas = {0: 1}                             # sumas desde la raíz, solo de esta rama

    def baja(n, suma):
        if n is None:
            return 0
        suma += n.valor
        cuantos = vistas.get(suma - k, 0)       # caminos que acaban en n
        vistas[suma] = vistas.get(suma, 0) + 1
        cuantos += baja(n.izq, suma) + baja(n.der, suma)
        vistas[suma] -= 1                       # al salir, se borra la huella
        return cuantos
    return baja(raiz, 0)
# @fin

print(caminos(Nodo(10, Nodo(5, Nodo(3, Nodo(3), Nodo(-2)), Nodo(2, None, Nodo(1))), Nodo(-3, None, Nodo(11))), 8))
