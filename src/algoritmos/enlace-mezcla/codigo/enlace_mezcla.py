# @mostrar
class Nodo:
    def __init__(self, valor, sig=None):
        self.valor, self.sig = valor, sig


def mezclar(a, b):
    ultimo = centinela = Nodo(0)
    while a and b:
        if b.valor < a.valor:
            a, b = b, a                 # el menor de los dos, siempre en a
        ultimo.sig = a                  # se engancha
        ultimo, a = a, a.sig
    ultimo.sig = a or b                 # lo que quede, entero
    return centinela.sig
# @fin

n, sale = mezclar(Nodo(1, Nodo(4, Nodo(6))), Nodo(2, Nodo(3, Nodo(7)))), []
while n:
    sale.append(n.valor)
    n = n.sig
print(*sale)
