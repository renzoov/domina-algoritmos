# @mostrar
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


def insertar_despues(nodo, valor):
    nodo.siguiente = Nodo(valor, nodo.siguiente)


def borrar(inicio, valor):
    if inicio is None:
        return None
    if inicio.valor == valor:
        return inicio.siguiente
    anterior = inicio
    while anterior.siguiente is not None:
        if anterior.siguiente.valor == valor:
            anterior.siguiente = anterior.siguiente.siguiente
            break
        anterior = anterior.siguiente
    return inicio
# @fin

inicio = Nodo(7, Nodo(3, Nodo(9)))
insertar_despues(inicio.siguiente, 5)
inicio = borrar(inicio, 7)
nodo = inicio
while nodo is not None:
    print(nodo.valor)
    nodo = nodo.siguiente
