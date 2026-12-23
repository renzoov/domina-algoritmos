# @mostrar
class Nodo:
    def __init__(self):
        self.hijos = {}         # letra -> nodo
        self.fin = False        # ¿termina aquí una palabra?


class Trie:
    def __init__(self):
        self.raiz = Nodo()

    def insertar(self, palabra):
        n = self.raiz
        for letra in palabra:
            if letra not in n.hijos:
                n.hijos[letra] = Nodo()
            n = n.hijos[letra]
        n.fin = True

    def esta(self, palabra):
        n = self.raiz
        for letra in palabra:
            n = n.hijos.get(letra)
            if n is None:
                return False    # no sigue ningún camino
        return n.fin            # ¿palabra o solo prefijo?
# @fin

t = Trie()
t.insertar("casa")
t.insertar("caso")
t.insertar("sol")
print("si" if t.esta("caso") else "no")
print("si" if t.esta("cas") else "no")
print("si" if t.esta("sola") else "no")
