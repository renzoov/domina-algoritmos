# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def insertar(n, x):
    if n is None:
        return Nodo(x)          # aquí hay un hueco: es su sitio
    if x < n.valor:
        n.izq = insertar(n.izq, x)
    elif x > n.valor:
        n.der = insertar(n.der, x)
    return n                    # si ya estaba, no cambia nada

def en_orden(n):
    return en_orden(n.izq) + [n.valor] + en_orden(n.der) if n else []
# @fin

raiz = None
raiz = insertar(raiz, 8)
raiz = insertar(raiz, 3)
raiz = insertar(raiz, 10)
raiz = insertar(raiz, 1)
raiz = insertar(raiz, 6)
raiz = insertar(raiz, 3)
print(*en_orden(raiz))
