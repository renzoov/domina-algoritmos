# @mostrar
class Nodo:
    def __init__(self, valor, izq=None, der=None):
        self.valor, self.izq, self.der = valor, izq, der


def desde_la_derecha(raiz):
    nivel, sale = [raiz] if raiz else [], []
    while nivel:
        sale.append(nivel[-1].valor)            # el último del nivel tapa a los demás
        nivel = [h for n in nivel for h in (n.izq, n.der) if h]
    return sale
# @fin

print(*desde_la_derecha(Nodo(1, Nodo(2, None, Nodo(5, Nodo(6))), Nodo(3))))
