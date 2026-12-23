# @mostrar
class Nodo:
    def __init__(self):
        self.hijos = {}
        self.pasan = 0          # cuántas palabras pasan por aquí


class Trie:
    def __init__(self):
        self.raiz = Nodo()

    def insertar(self, palabra):
        n = self.raiz
        n.pasan += 1
        for letra in palabra:
            n = n.hijos.setdefault(letra, Nodo())
            n.pasan += 1

    def cuantas(self, prefijo):
        n = self.raiz
        for letra in prefijo:
            n = n.hijos.get(letra)
            if n is None:
                return 0
        return n.pasan          # no hace falta mirar más abajo
# @fin

t = Trie()
t.insertar("casa")
t.insertar("caso")
t.insertar("cama")
t.insertar("sol")
print(t.cuantas("ca"))
print(t.cuantas("cas"))
print(t.cuantas("mi"))
