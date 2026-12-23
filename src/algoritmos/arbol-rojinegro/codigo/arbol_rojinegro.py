# @mostrar
class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.izq = self.der = None
        self.roja = True        # los nuevos entran en rojo


def es_roja(n):
    return n is not None and n.roja     # el vacío cuenta como negro


def rotar_izquierda(n):
    sube = n.der
    n.der, sube.izq = sube.izq, n
    sube.roja, n.roja = n.roja, True    # hereda el color
    return sube


def rotar_derecha(n):
    sube = n.izq
    n.izq, sube.der = sube.der, n
    sube.roja, n.roja = n.roja, True
    return sube


def mete(n, x):
    if n is None:
        return Nodo(x)
    if x < n.valor:
        n.izq = mete(n.izq, x)
    elif x > n.valor:
        n.der = mete(n.der, x)
    if es_roja(n.der) and not es_roja(n.izq):
        n = rotar_izquierda(n)          # rojo a la derecha
    if es_roja(n.izq) and es_roja(n.izq.izq):
        n = rotar_derecha(n)            # dos rojos seguidos
    if es_roja(n.izq) and es_roja(n.der):
        n.roja = True                   # el rojo sube
        n.izq.roja = n.der.roja = False
    return n


def insertar(raiz, x):
    raiz = mete(raiz, x)
    raiz.roja = False                   # la raíz, siempre negra
    return raiz


def negros(n):                          # por cualquier camino da lo mismo
    return 0 if n is None else negros(n.izq) + (not n.roja)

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
print(negros(raiz))
print(*en_orden(raiz))
