# @mostrar
class Nodo:
    def __init__(self, valor, sig=None):
        self.valor, self.sig = valor, sig


def entrada(inicio):
    lento = rapido = inicio
    while rapido and rapido.sig:
        lento, rapido = lento.sig, rapido.sig.sig
        if lento is rapido:                     # hay ciclo
            otro = inicio
            while otro is not lento:            # los dos, de uno en uno
                otro, lento = otro.sig, lento.sig
            return otro
    return None
# @fin

ultimo = Nodo(6)
tres = Nodo(3, Nodo(4, Nodo(5, ultimo)))
ultimo.sig = tres
print(entrada(Nodo(1, Nodo(2, tres))).valor)
