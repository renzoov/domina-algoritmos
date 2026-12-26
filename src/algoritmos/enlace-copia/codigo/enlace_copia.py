# @mostrar
class Nodo:
    def __init__(self, valor):
        self.valor, self.sig, self.atajo = valor, None, None


def copiar(inicio):
    copia = {None: None}                        # original → su copia
    n = inicio
    while n:
        copia[n] = Nodo(n.valor)                # 1. los nodos, sin flechas
        n = n.sig
    n = inicio
    while n:
        copia[n].sig = copia[n.sig]             # 2. las flechas, traducidas
        copia[n].atajo = copia[n.atajo]
        n = n.sig
    return copia[inicio]
# @fin

a, b, c = Nodo(7), Nodo(3), Nodo(9)
a.sig, b.sig = b, c
a.atajo, b.atajo, c.atajo = c, b, a
n, sale = copiar(a), []
a.valor = b.valor = c.valor = 0
while n:
    sale.append(f"{n.valor}-{n.atajo.valor}")
    n = n.sig
print(*sale)
