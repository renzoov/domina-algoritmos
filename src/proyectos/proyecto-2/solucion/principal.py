# Visualizador de ordenamientos: solución.
import sys


# @parte dibuja
def dibuja(xs):
    ancho = max(len(str(x)) for x in xs)
    filas = []
    for alto in range(max(xs), 0, -1):              # de arriba abajo
        filas.append(" ".join(("#" if x >= alto else " ").rjust(ancho) for x in xs))
    filas.append(" ".join(str(x).rjust(ancho) for x in xs))
    return "\n".join(f.rstrip() for f in filas)
# @fin


# @parte registro
class Registro:
    """Un arreglo que apunta todo lo que le hacen."""

    def __init__(self, xs):
        self.xs, self.pasos = list(xs), []
        self.comparaciones = self.cambios = 0

    def menor(self, i, j):
        self.comparaciones += 1
        self.pasos.append(f"compara {i} {j}")
        return self.xs[i] < self.xs[j]

    def cambia(self, i, j):
        self.cambios += 1
        self.pasos.append(f"cambia {i} {j}")
        self.xs[i], self.xs[j] = self.xs[j], self.xs[i]

    def pon(self, i, x):
        self.cambios += 1
        self.pasos.append(f"pon {i} {x}")
        self.xs[i] = x

    def totales(self):
        return f"comparaciones {self.comparaciones} cambios {self.cambios}"
# @fin


# @parte sencillos
def burbuja(r):
    for fin in range(len(r.xs) - 1, 0, -1):
        hubo = False
        for i in range(fin):
            if r.menor(i + 1, i):
                r.cambia(i, i + 1)
                hubo = True
        if not hubo:                                # una pasada sin cambios: ya está
            return


def seleccion(r):
    for i in range(len(r.xs) - 1):
        m = i
        for j in range(i + 1, len(r.xs)):
            if r.menor(j, m):
                m = j
        if m != i:
            r.cambia(i, m)


def insercion(r, salto=1):
    for i in range(salto, len(r.xs)):
        j = i
        while j >= salto and r.menor(j, j - salto):
            r.cambia(j - salto, j)
            j -= salto


def shell(r):
    salto = len(r.xs) // 2
    while salto > 0:
        insercion(r, salto)
        salto //= 2
# @fin


# @parte rapidos
def mezcla(r, a=0, b=None):
    b = len(r.xs) if b is None else b
    if b - a < 2:
        return
    m = (a + b) // 2
    mezcla(r, a, m)
    mezcla(r, m, b)
    sale, i, j = [], a, m
    while i < m and j < b:
        if r.menor(j, i):                           # si empatan, el de la izquierda: estable
            sale.append(r.xs[j])
            j += 1
        else:
            sale.append(r.xs[i])
            i += 1
    sale += r.xs[i:m] + r.xs[j:b]
    for k, x in enumerate(sale):
        r.pon(a + k, x)


def rapido(r, a=0, b=None):
    b = len(r.xs) - 1 if b is None else b
    if a >= b:
        return
    r.cambia((a + b) // 2, b)                       # el pivote, al final
    frontera = a
    for i in range(a, b):
        if r.menor(i, b):
            if i != frontera:
                r.cambia(i, frontera)
            frontera += 1
    r.cambia(frontera, b)
    rapido(r, a, frontera - 1)
    rapido(r, frontera + 1, b)


def baja(r, i, n):
    while 2 * i + 1 < n:
        h = 2 * i + 1
        if h + 1 < n and r.menor(h, h + 1):         # el hijo mayor
            h += 1
        if not r.menor(i, h):
            return
        r.cambia(i, h)
        i = h


def monticulo(r):
    n = len(r.xs)
    for i in reversed(range(n // 2)):
        baja(r, i, n)
    for fin in range(n - 1, 0, -1):
        r.cambia(0, fin)
        baja(r, 0, fin)
# @fin


SIETE = {"burbuja": burbuja, "seleccion": seleccion, "insercion": insercion, "shell": shell, "mezcla": mezcla, "rapido": rapido, "monticulo": monticulo}


# @parte ordena
def ordena(nombre, xs):
    r = Registro(xs)
    SIETE[nombre](r)
    return r


def orden_ordena(nombre, *xs):
    r = ordena(nombre, map(int, xs))
    return "\n".join(["datos " + " ".join(xs), *r.pasos, "final " + " ".join(map(str, r.xs)), r.totales()])
# @fin


# @parte datos
def datos(tipo, s, n):
    def azar(tope):
        nonlocal s
        s = s * 48271 % 2147483647
        return s % tope

    if tipo == "azar":
        return [azar(n) + 1 for _ in range(n)]
    if tipo == "iguales":
        return [azar(3) + 1 for _ in range(n)]
    xs = list(range(1, n + 1))
    if tipo == "reves":
        return xs[::-1]
    for _ in range(n // 20 + 1):                    # casi ordenados: unos pocos vecinos cambiados
        i = azar(n - 1)
        xs[i], xs[i + 1] = xs[i + 1], xs[i]
    return xs


def compara(tipo, s, n):
    xs = datos(tipo, s, n)
    return "\n".join(f"{nombre} {ordena(nombre, xs).totales()}" for nombre in SIETE)
# @fin


sys.setrecursionlimit(100000)
ORDENES = {
    "dibuja": lambda *xs: dibuja([int(x) for x in xs]),
    "ordena": orden_ordena,
    "cuenta": lambda nombre, *xs: ordena(nombre, map(int, xs)).totales(),
    "datos": lambda tipo, s, n: " ".join(map(str, datos(tipo, int(s), int(n)))),
    "compara": lambda tipo, s, n: compara(tipo, int(s), int(n)),
}
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](*partes[1:])
        if sale:
            print(sale)
