# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der


def diametro(raiz):
    mejor = 0

    def hondo(n):                               # ramas hasta su hoja más lejana
        nonlocal mejor
        if n is None:
            return -1
        izq, der = hondo(n.izq) + 1, hondo(n.der) + 1
        mejor = max(mejor, izq + der)           # el camino que gira en n
        return max(izq, der)                    # arriba solo puede subir un lado
    hondo(raiz)
    return mejor
# @fin

print(diametro(Nodo(1, Nodo(2, Nodo(4, Nodo(6)), Nodo(5, None, Nodo(7))))))
