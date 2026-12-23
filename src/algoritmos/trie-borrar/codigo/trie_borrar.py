# @mostrar
class Nodo:
    def __init__(self):
        self.hijos = {}
        self.fin = False


class Trie:
    def __init__(self, palabras):
        self.raiz = Nodo()
        for palabra in palabras:
            n = self.raiz
            for letra in palabra:
                n = n.hijos.setdefault(letra, Nodo())
            n.fin = True

    def borrar(self, palabra):
        def quita(n, i):            # ¿ya no hace falta este nodo?
            if i == len(palabra):
                n.fin = False
            else:
                h = n.hijos.get(palabra[i])
                if h is None:
                    return False    # la palabra no estaba
                if quita(h, i + 1):
                    del n.hijos[palabra[i]]
            return not n.fin and not n.hijos

        quita(self.raiz, 0)

    def nodos(self):                # sin contar la raíz
        def cuenta(n):
            return sum(1 + cuenta(h) for h in n.hijos.values())
        return cuenta(self.raiz)
# @fin

t = Trie(["sol", "sola"])
print(t.nodos())
t.borrar("sola")
print(t.nodos())
t.borrar("sol")
print(t.nodos())
