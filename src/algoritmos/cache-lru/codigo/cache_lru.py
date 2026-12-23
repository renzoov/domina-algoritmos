# @mostrar
class Nodo:
    def __init__(self, llave=0, valor=0):
        self.llave, self.valor = llave, valor
        self.ant = self.sig = self


class CacheLRU:
    def __init__(self, cabe):
        self.cabe = cabe
        self.nodos = {}                 # llave -> nodo
        self.centro = Nodo()            # centinela: después, lo más reciente

    def quita(self, n):
        n.ant.sig, n.sig.ant = n.sig, n.ant

    def al_frente(self, n):
        c = self.centro
        n.ant, n.sig = c, c.sig
        c.sig.ant = n
        c.sig = n

    def lee(self, llave):
        n = self.nodos.get(llave)
        if n is None:
            return -1
        self.quita(n)                   # leer también es usar
        self.al_frente(n)
        return n.valor

    def guarda(self, llave, valor):
        n = self.nodos.get(llave)
        if n:
            self.quita(n)
            n.valor = valor
        else:
            if len(self.nodos) == self.cabe:
                viejo = self.centro.ant         # el último de la fila
                self.quita(viejo)
                del self.nodos[viejo.llave]
            n = self.nodos[llave] = Nodo(llave, valor)
        self.al_frente(n)
# @fin

c = CacheLRU(2)
c.guarda(1, 10)
c.guarda(2, 20)
print(c.lee(1))
c.guarda(3, 30)
print(c.lee(2))
print(c.lee(3))
