# @mostrar
class Nodo:
    def __init__(self):
        self.hijos = {}
        self.veces = 0                      # cuántos sufijos pasan por aquí


def trie_de_sufijos(t):
    raiz, nodos = Nodo(), 0
    for i in range(len(t)):                 # cada sufijo, como una palabra
        n = raiz
        for c in t[i:]:
            if c not in n.hijos:
                n.hijos[c] = Nodo()
                nodos += 1                  # un trozo que no había salido
            n = n.hijos[c]
            n.veces += 1
    return raiz, nodos


def cuantas_veces(raiz, patron):
    n = raiz
    for c in patron:
        if c not in n.hijos:
            return 0
        n = n.hijos[c]
    return n.veces
# @fin

raiz, distintos = trie_de_sufijos("banana")
print(cuantas_veces(raiz, "ana"))
print(cuantas_veces(raiz, "nab"))
print(distintos)
