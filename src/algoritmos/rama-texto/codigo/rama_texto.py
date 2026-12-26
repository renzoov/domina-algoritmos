# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der


def escribe(n):
    if n is None:
        return "-"                              # el hueco también se escribe
    return f"{n.valor} {escribe(n.izq)} {escribe(n.der)}"


def lee(texto):
    piezas = iter(texto.split())

    def nodo():
        x = next(piezas)
        if x == "-":
            return None
        return Nodo(int(x), nodo(), nodo())     # primero la izquierda, después la derecha
    return nodo()
# @fin

texto = escribe(Nodo(1, Nodo(2), Nodo(3, Nodo(4), Nodo(5))))
print(texto)
print(escribe(lee(texto)))
