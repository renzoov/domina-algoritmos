# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der


def construye(pre, ino):
    donde = {v: i for i, v in enumerate(ino)}   # dónde está cada uno en el inorden
    raices = iter(pre)

    def tramo(desde, hasta):                    # los que están en ino[desde:hasta]
        if desde == hasta:
            return None
        v = next(raices)                        # la siguiente del preorden es la raíz
        corte = donde[v]
        return Nodo(v, tramo(desde, corte), tramo(corte + 1, hasta))
    return tramo(0, len(ino))


def postorden(n):
    return postorden(n.izq) + postorden(n.der) + [n.valor] if n else []
# @fin

print(*postorden(construye([3, 9, 1, 2, 7], [1, 9, 2, 3, 7])))
