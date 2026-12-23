# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def rotar_derecha(n):
    sube = n.izq
    if sube is None:
        return n
    n.izq = sube.der            # el del medio cambia de padre
    sube.der = n
    return sube                 # la nueva raíz


def rotar_izquierda(n):
    sube = n.der
    if sube is None:
        return n
    n.der = sube.izq
    sube.izq = n
    return sube


def preorden(n):
    return [n.valor] + preorden(n.izq) + preorden(n.der) if n else []
# @fin

raiz = Nodo(6, Nodo(4, Nodo(2), Nodo(5)), Nodo(7))
print(*preorden(raiz))
raiz = rotar_derecha(raiz)
print(*preorden(raiz))
raiz = rotar_izquierda(raiz)
print(*preorden(raiz))
