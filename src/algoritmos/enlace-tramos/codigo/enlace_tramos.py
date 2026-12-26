# @mostrar
class Nodo:
    def __init__(self, valor, sig=None):
        self.valor, self.sig = valor, sig


def por_tramos(inicio, k):
    antes = centinela = Nodo(0, inicio)
    while True:
        fin = antes
        for _ in range(k):                      # ¿quedan k nodos?
            fin = fin.sig
            if not fin:
                return centinela.sig            # no: el resto se queda igual
        primero, previo, nodo = antes.sig, fin.sig, antes.sig
        for _ in range(k):                      # el primero acabará señalando al resto
            nodo.sig, previo, nodo = previo, nodo, nodo.sig
        antes.sig = previo                      # se engancha el tramo girado
        antes = primero                         # que ahora es el último
# @fin

lista = None
for x in range(8, 0, -1):
    lista = Nodo(x, lista)
n, sale = por_tramos(lista, 3), []
while n:
    sale.append(n.valor)
    n = n.sig
print(*sale)
