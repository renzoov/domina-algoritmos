# @mostrar
class Nodo:
    def __init__(self, valor, sig=None):
        self.valor = valor
        self.sig = sig


def ordenar(cabeza):
    if not cabeza or not cabeza.sig:
        return cabeza
    lento, rapido = cabeza, cabeza.sig
    while rapido and rapido.sig:
        lento, rapido = lento.sig, rapido.sig.sig
    b = lento.sig
    lento.sig = None                  # se corta en dos
    return mezclar(ordenar(cabeza), ordenar(b))


def mezclar(a, b):
    fin = centinela = Nodo(0)
    while a and b:
        if a.valor <= b.valor:
            fin.sig, a = a, a.sig
        else:
            fin.sig, b = b, b.sig
        fin = fin.sig
    fin.sig = a or b                  # el resto se engancha entero
    return centinela.sig
# @fin

lista = None
for x in [2, 3, 1, 4]:
    lista = Nodo(x, lista)
n = ordenar(lista)
sale = []
while n:
    sale.append(n.valor)
    n = n.sig
print(*sale)
