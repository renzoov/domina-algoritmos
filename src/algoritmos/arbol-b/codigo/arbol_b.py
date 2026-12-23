# @mostrar
from bisect import bisect_left


class Nodo:
    def __init__(self, claves, hijos):
        self.claves = claves
        self.hijos = hijos          # vacía si es una hoja


class ArbolB:
    def __init__(self, maximo):
        self.maximo = maximo
        self.raiz = Nodo([], [])

    def insertar_todos(self, xs):
        for x in xs:
            sube = self.mete(self.raiz, x)
            if sube:                # la raíz se ha dividido: un nivel más
                clave, der = sube
                self.raiz = Nodo([clave], [self.raiz, der])

    def mete(self, n, x):
        i = bisect_left(n.claves, x)
        if i < len(n.claves) and n.claves[i] == x:
            return None             # ya estaba
        if not n.hijos:
            n.claves.insert(i, x)
        else:
            sube = self.mete(n.hijos[i], x)
            if sube:                # un hijo se ha dividido
                n.claves.insert(i, sube[0])
                n.hijos.insert(i + 1, sube[1])
        if len(n.claves) <= self.maximo:
            return None
        m = len(n.claves) // 2      # dividir: sube la del medio
        clave = n.claves[m]
        der = Nodo(n.claves[m + 1:], n.hijos[m + 1:])
        n.claves, n.hijos = n.claves[:m], n.hijos[:m + 1]
        return clave, der

    def esta(self, x):
        n = self.raiz
        while True:
            i = bisect_left(n.claves, x)
            if i < len(n.claves) and n.claves[i] == x:
                return True
            if not n.hijos:
                return False
            n = n.hijos[i]

    def niveles(self):
        n, c = self.raiz, 1
        while n.hijos:
            n, c = n.hijos[0], c + 1
        return c
# @fin

a = ArbolB(3)
a.insertar_todos([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
print(a.niveles())
print("si" if a.esta(7) else "no")
print("si" if a.esta(11) else "no")
