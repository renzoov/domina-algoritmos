# @mostrar
class Nodo:
    def __init__(self, valor, sig=None):
        self.valor, self.sig = valor, sig


def es_palindromo(inicio):
    lento = rapido = inicio
    while rapido and rapido.sig:                # 1. el nodo del medio
        lento, rapido = lento.sig, rapido.sig.sig
    previo = None
    while lento:                                # 2. la segunda mitad, al revés
        lento.sig, previo, lento = previo, lento, lento.sig
    while previo:                               # 3. se comparan las dos mitades
        if previo.valor != inicio.valor:
            return False
        previo, inicio = previo.sig, inicio.sig
    return True
# @fin

a = Nodo(1, Nodo(2, Nodo(3, Nodo(2, Nodo(1)))))
b = Nodo(1, Nodo(2, Nodo(3)))
print(*["si" if es_palindromo(x) else "no" for x in (a, b)])
