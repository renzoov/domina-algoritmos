# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor = valor
        self.izq = izq
        self.der = der


def solo_hijos(n):              # ¡mal!: solo mira a los hijos
    if n is None:
        return True
    if n.izq and n.izq.valor >= n.valor:
        return False
    if n.der and n.der.valor <= n.valor:
        return False
    return solo_hijos(n.izq) and solo_hijos(n.der)


def valido(n, menor=float("-inf"), mayor=float("inf")):
    if n is None:
        return True
    if not menor < n.valor < mayor:
        return False
    return valido(n.izq, menor, n.valor) and valido(n.der, n.valor, mayor)
# @fin

raiz = Nodo(8, Nodo(3, Nodo(1), Nodo(9)), Nodo(10, None, Nodo(14)))
print("si" if solo_hijos(raiz) else "no")
print("si" if valido(raiz) else "no")
