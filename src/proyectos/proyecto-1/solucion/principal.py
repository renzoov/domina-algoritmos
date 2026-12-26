# Tu propia librería de estructuras: solución.
import heapq
import sys
import time


# @parte arreglo
class Arreglo:
    def __init__(self):
        self.casillas = [None] * 4      # la memoria reservada
        self.n = 0                      # las que se usan

    def agrega(self, x):
        if self.n == len(self.casillas):
            nuevas = [None] * (2 * self.n)
            for i in range(self.n):
                nuevas[i] = self.casillas[i]
            self.casillas = nuevas
        self.casillas[self.n] = x
        self.n += 1

    def lee(self, i):
        if not 0 <= i < self.n:
            raise IndexError(i)
        return self.casillas[i]

    def quita(self):
        x = self.lee(self.n - 1)
        self.n -= 1
        self.casillas[self.n] = None    # que nadie siga sujetando ese dato
        return x
# @fin


# @parte lista
class Nodo:
    def __init__(self, dato):
        self.dato = dato
        self.antes = self.despues = self


class Lista:
    def __init__(self):
        self.guardia = Nodo(None)       # un nodo sin dato: une el final con el principio

    def _entre(self, a, dato, b):
        n = Nodo(dato)
        n.antes, n.despues = a, b
        a.despues = b.antes = n

    def al_inicio(self, dato):
        self._entre(self.guardia, dato, self.guardia.despues)

    def al_final(self, dato):
        self._entre(self.guardia.antes, dato, self.guardia)

    def quita(self, dato):
        n = self.guardia.despues
        while n is not self.guardia and n.dato != dato:
            n = n.despues
        if n is self.guardia:
            return False
        n.antes.despues, n.despues.antes = n.despues, n.antes
        return True

    def datos(self, al_reves=False):
        sale, n = [], self.guardia.antes if al_reves else self.guardia.despues
        while n is not self.guardia:
            sale.append(n.dato)
            n = n.antes if al_reves else n.despues
        return sale
# @fin


# @parte tabla
class Tabla:
    def __init__(self):
        self.cubetas = [[] for _ in range(8)]
        self.n = 0

    def _cubeta(self, llave):
        h = 0
        for c in llave:
            h = (h * 31 + ord(c)) % 4294967296
        return self.cubetas[h % len(self.cubetas)]

    def pon(self, llave, valor):
        cubeta = self._cubeta(llave)
        for par in cubeta:
            if par[0] == llave:
                par[1] = valor
                return False
        cubeta.append([llave, valor])
        self.n += 1
        if self.n > 0.75 * len(self.cubetas):
            self._crece()
        return True

    def _crece(self):
        viejas = self.cubetas
        self.cubetas = [[] for _ in range(2 * len(viejas))]
        for cubeta in viejas:
            for par in cubeta:                      # cada llave cambia de sitio
                self._cubeta(par[0]).append(par)

    def lee(self, llave):
        for k, v in self._cubeta(llave):
            if k == llave:
                return v
        return None

    def borra(self, llave):
        cubeta = self._cubeta(llave)
        for i, par in enumerate(cubeta):
            if par[0] == llave:
                cubeta[i] = cubeta[-1]              # el último ocupa su lugar
                cubeta.pop()
                self.n -= 1
                return True
        return False
# @fin


# @parte monticulo
class Monticulo:
    def __init__(self):
        self.xs = []

    def mete(self, x):
        xs, i = self.xs, len(self.xs)
        xs.append(x)
        while i > 0 and xs[i] < xs[(i - 1) // 2]:   # sube mientras gane a su padre
            p = (i - 1) // 2
            xs[i], xs[p] = xs[p], xs[i]
            i = p

    def saca(self):
        xs = self.xs
        menor, ultimo = xs[0], xs.pop()
        if xs:
            xs[0] = ultimo
            i = 0
            while True:                             # baja por el hijo menor
                m = i
                for h in (2 * i + 1, 2 * i + 2):
                    if h < len(xs) and xs[h] < xs[m]:
                        m = h
                if m == i:
                    break
                xs[i], xs[m] = xs[m], xs[i]
                i = m
        return menor
# @fin


# @parte arbol
class Hoja:
    def __init__(self, x):
        self.x, self.izq, self.der, self.alto = x, None, None, 1


def alto(n):
    return n.alto if n else 0


def mide_alto(n):
    n.alto = 1 + max(alto(n.izq), alto(n.der))
    return n


def gira_derecha(n):
    s = n.izq
    n.izq, s.der = s.der, n
    mide_alto(n)
    return mide_alto(s)


def gira_izquierda(n):
    s = n.der
    n.der, s.izq = s.izq, n
    mide_alto(n)
    return mide_alto(s)


def mete(n, x):
    if n is None:
        return Hoja(x)
    if x < n.x:
        n.izq = mete(n.izq, x)
    elif x > n.x:
        n.der = mete(n.der, x)
    mide_alto(n)
    if alto(n.izq) - alto(n.der) > 1:
        if alto(n.izq.der) > alto(n.izq.izq):       # en zigzag: primero se endereza
            n.izq = gira_izquierda(n.izq)
        return gira_derecha(n)
    if alto(n.der) - alto(n.izq) > 1:
        if alto(n.der.izq) > alto(n.der.der):
            n.der = gira_derecha(n.der)
        return gira_izquierda(n)
    return n


def esta(n, x):
    while n and n.x != x:
        n = n.izq if x < n.x else n.der
    return n is not None


def en_orden(n):
    return en_orden(n.izq) + [n.x] + en_orden(n.der) if n else []
# @fin


# @parte azar
def azar(s, n):
    tabla, monticulo, raiz = Tabla(), Monticulo(), None
    suya, suyo, conjunto = {}, [], set()
    for paso in range(n):
        s = s * 48271 % 2147483647
        que, x = s % 5, s // 5 % 100                # pocas llaves: se repiten y se borran
        if que < 2:
            tabla.pon(str(x), str(paso))
            suya[str(x)] = str(paso)
            raiz = mete(raiz, x)
            conjunto.add(x)
        elif que == 2:
            if tabla.borra(str(x)) != (suya.pop(str(x), None) is not None):
                return f"la tabla falla al borrar en el paso {paso}"
        elif que == 3 or not suyo:
            monticulo.mete(x)
            heapq.heappush(suyo, x)
        elif monticulo.saca() != heapq.heappop(suyo):
            return f"el monticulo falla en el paso {paso}"
        if tabla.lee(str(x)) != suya.get(str(x)) or tabla.n != len(suya):
            return f"la tabla falla en el paso {paso}"
        if esta(raiz, x) != (x in conjunto):
            return f"el arbol falla en el paso {paso}"
    return "bien" if en_orden(raiz) == sorted(conjunto) else "el arbol no esta en orden"
# @fin


# @parte mide
def cronometra(hace):
    mejor = float("inf")
    for _ in range(3):                              # el mejor de tres: menos ruido
        t = time.perf_counter()
        hace()
        mejor = min(mejor, time.perf_counter() - t)
    return round(mejor * 1000)


def mide(n):
    def mia():
        t = Tabla()
        for i in range(n):
            t.pon(str(i), i)

    def suya():
        t = {}
        for i in range(n):
            t[str(i)] = i

    def mio():
        m = Monticulo()
        for i in range(n):
            m.mete(i * 48271 % 65537)
        while m.xs:
            m.saca()

    def suyo():
        m = []
        for i in range(n):
            heapq.heappush(m, i * 48271 % 65537)
        while m:
            heapq.heappop(m)

    return (f"tabla: la mia {cronometra(mia)} ms, la del lenguaje {cronometra(suya)} ms\n"
            f"monticulo: el mio {cronometra(mio)} ms, el del lenguaje {cronometra(suyo)} ms")
# @fin


arreglo, lista, tabla, monticulo, arbol = Arreglo(), Lista(), Tabla(), Monticulo(), None
si = lambda x: "si" if x else "no"


def orden_arreglo(que, *xs):
    if que == "agrega":
        for x in xs:
            arreglo.agrega(x)
        return f"tamano {arreglo.n} capacidad {len(arreglo.casillas)}"
    if que == "muestra":
        return " ".join(arreglo.lee(i) for i in range(arreglo.n)) or "vacio"
    try:
        return arreglo.lee(int(xs[0])) if que == "lee" else arreglo.quita()
    except IndexError:
        return "fuera" if que == "lee" else "vacio"


def orden_lista(que, x=None):
    if que in ("inicio", "final"):
        return lista.al_inicio(x) if que == "inicio" else lista.al_final(x)
    return si(lista.quita(x)) if que == "quita" else " ".join(lista.datos(que == "reves")) or "vacia"


def orden_tabla(que, llave=None, valor=None):
    if que == "pon":
        return "nueva" if tabla.pon(llave, valor) else "cambiada"
    if que == "lee":
        return tabla.lee(llave) or "no esta"
    return si(tabla.borra(llave)) if que == "borra" else f"{tabla.n} de {len(tabla.cubetas)}"


def orden_monticulo(que, *xs):
    if que == "mete":
        for x in xs:
            monticulo.mete(int(x))
        return ""
    if not monticulo.xs:
        return "vacio"
    return " ".join(map(str, monticulo.xs)) if que == "muestra" else str(monticulo.xs[0] if que == "mira" else monticulo.saca())


def orden_arbol(que, *xs):
    global arbol
    if que == "mete":
        for x in xs:
            arbol = mete(arbol, int(x))
        return ""
    if que == "esta":
        return si(esta(arbol, int(xs[0])))
    return str(alto(arbol)) if que == "altura" else " ".join(map(str, en_orden(arbol)))


ORDENES = {
    "arreglo": orden_arreglo, "lista": orden_lista, "tabla": orden_tabla, "monticulo": orden_monticulo, "arbol": orden_arbol,
    "azar": lambda s, n: azar(int(s), int(n)), "mide": lambda n: mide(int(n)),
}
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](*partes[1:])
        if sale:
            print(sale)
