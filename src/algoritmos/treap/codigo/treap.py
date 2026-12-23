# @mostrar
class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.izq = self.der = None
        # Aquí iría random(). Con esta cuenta sale siempre lo mismo
        self.prio = valor * 40503 % 65536


def rotar_derecha(n):
    sube = n.izq
    n.izq, sube.der = sube.der, n
    return sube


def rotar_izquierda(n):
    sube = n.der
    n.der, sube.izq = sube.izq, n
    return sube


def insertar(n, x):
    if n is None:
        return Nodo(x)
    if x < n.valor:
        n.izq = insertar(n.izq, x)
        if n.izq.prio > n.prio:         # el hijo manda más: sube
            return rotar_derecha(n)
    elif x > n.valor:
        n.der = insertar(n.der, x)
        if n.der.prio > n.prio:
            return rotar_izquierda(n)
    return n


def altura(n):
    return -1 if n is None else 1 + max(altura(n.izq), altura(n.der))

def en_orden(n):
    return en_orden(n.izq) + [n.valor] + en_orden(n.der) if n else []
# @fin

raiz = None
raiz = insertar(raiz, 1)
raiz = insertar(raiz, 2)
raiz = insertar(raiz, 3)
raiz = insertar(raiz, 4)
raiz = insertar(raiz, 5)
raiz = insertar(raiz, 6)
raiz = insertar(raiz, 7)
print(altura(raiz))
print(*en_orden(raiz))
