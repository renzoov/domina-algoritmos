# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def borrar(n, x):
    if n is None:
        return None             # no estaba
    if x < n.valor:
        n.izq = borrar(n.izq, x)
    elif x > n.valor:
        n.der = borrar(n.der, x)
    elif n.izq is None:
        return n.der            # cero hijos, o solo el derecho
    elif n.der is None:
        return n.izq            # solo el izquierdo
    else:                       # dos: sube el menor de la derecha
        menor = n.der
        while menor.izq is not None:
            menor = menor.izq
        n.valor = menor.valor
        n.der = borrar(n.der, menor.valor)
    return n

def en_orden(n):
    return en_orden(n.izq) + [n.valor] + en_orden(n.der) if n else []
# @fin

raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(6, Nodo(4), Nodo(7))), Nodo(10, None, Nodo(14, Nodo(13), None)))
raiz = borrar(raiz, 4)
print(*en_orden(raiz))
raiz = borrar(raiz, 10)
print(*en_orden(raiz))
raiz = borrar(raiz, 3)
print(*en_orden(raiz))
