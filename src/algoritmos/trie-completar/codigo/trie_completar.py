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

    def completar(self, prefijo, limite):
        n = self.raiz
        for letra in prefijo:       # 1. bajar hasta el prefijo
            n = n.hijos.get(letra)
            if n is None:
                return []
        sale = []

        def recorre(n, palabra):    # 2. recorrer lo que cuelga
            if len(sale) == limite:
                return
            if n.fin:
                sale.append(palabra)
            for letra in sorted(n.hijos):
                recorre(n.hijos[letra], palabra + letra)

        recorre(n, prefijo)
        return sale
# @fin

t = Trie(["sol", "caso", "cama", "casa"])
print(*t.completar("ca", 2))
