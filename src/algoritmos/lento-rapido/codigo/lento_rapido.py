# @mostrar
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


def mitad(inicio):
    lento = rapido = inicio
    while rapido is not None and rapido.siguiente is not None:
        lento = lento.siguiente
        rapido = rapido.siguiente.siguiente
    return lento


def hay_ciclo(inicio):
    lento = rapido = inicio
    while rapido is not None and rapido.siguiente is not None:
        lento = lento.siguiente
        rapido = rapido.siguiente.siguiente
        if lento is rapido:
            return True
    return False
# @fin

cinco = Nodo(5)
tres = Nodo(3, Nodo(4, cinco))
lista = Nodo(1, Nodo(2, tres))
print(mitad(lista).valor)
print(int(hay_ciclo(lista)))
cinco.siguiente = tres
print(int(hay_ciclo(lista)))
