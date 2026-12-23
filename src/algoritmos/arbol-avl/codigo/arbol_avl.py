# @mostrar
class Nodo:
    def __init__(self, valor):
        self.valor = valor
        self.izq = self.der = None
        self.alto = 0           # se guarda para no recalcularla


def alto(n):
    return n.alto if n else -1


def medir(n):
    n.alto = 1 + max(alto(n.izq), alto(n.der))


def rotar_derecha(n):
    sube = n.izq
    n.izq, sube.der = sube.der, n
    medir(n)                    # primero el que baja
    medir(sube)
    return sube


def rotar_izquierda(n):
    sube = n.der
    n.der, sube.izq = sube.izq, n
    medir(n)
    medir(sube)
    return sube


def equilibrar(n):
    medir(n)
    resta = alto(n.izq) - alto(n.der)
    if resta > 1:               # pesa a la izquierda
        if alto(n.izq.izq) < alto(n.izq.der):
            n.izq = rotar_izquierda(n.izq)      # era un zigzag
        return rotar_derecha(n)
    if resta < -1:              # pesa a la derecha
        if alto(n.der.der) < alto(n.der.izq):
            n.der = rotar_derecha(n.der)
        return rotar_izquierda(n)
    return n


def insertar(n, x):
    if n is None:
        return Nodo(x)
    if x < n.valor:
        n.izq = insertar(n.izq, x)
    elif x > n.valor:
        n.der = insertar(n.der, x)
    return equilibrar(n)        # lo único nuevo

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
print(alto(raiz))
print(*en_orden(raiz))
