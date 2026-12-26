# Laberintos y sudokus: solución.
import sys
from collections import deque

semilla = 0


def azar(tope):
    global semilla
    semilla = semilla * 48271 % 2147483647
    return semilla % tope


# @parte laberinto
class Laberinto:
    """Las celdas se numeran por filas. De cada una se guarda a cuáles se puede pasar."""

    def __init__(self, filas, columnas):
        self.filas, self.columnas = filas, columnas
        self.pasa = [set() for _ in range(filas * columnas)]
        self.pasos = []                                     # para la animación

    def vecinas(self, i):
        """Arriba, derecha, abajo, izquierda: las que caen dentro."""
        f, c = divmod(i, self.columnas)
        sale = [i - self.columnas] if f > 0 else []
        if c < self.columnas - 1:
            sale.append(i + 1)
        if f < self.filas - 1:
            sale.append(i + self.columnas)
        return sale + [i - 1] if c > 0 else sale

    def abre(self, a, b):
        self.pasa[a].add(b)
        self.pasa[b].add(a)
        self.pasos.append(f"abre {a} {b}")

    def dibuja(self, camino=()):
        camino, sale = set(camino), ["+" + "---+" * self.columnas]
        for f in range(self.filas):
            celdas = range(f * self.columnas, (f + 1) * self.columnas)
            sale.append("|" + "".join((" o " if i in camino else "   ") + (" " if i + 1 in self.pasa[i] else "|") for i in celdas))
            sale.append("+" + "".join("   +" if i + self.columnas in self.pasa[i] else "---+" for i in celdas))
        return "\n".join(sale)
# @fin


# @parte dfs
def con_dfs(filas, columnas):
    """Cava por donde pueda; si se queda sin salida, retrocede."""
    lab = Laberinto(filas, columnas)
    vistas, pila = {0}, [0]
    while pila:
        libres = [j for j in lab.vecinas(pila[-1]) if j not in vistas]
        if not libres:
            pila.pop()
            continue
        j = libres[azar(len(libres))]
        lab.abre(pila[-1], j)
        vistas.add(j)
        pila.append(j)
    return lab
# @fin


# @parte kruskal
def con_kruskal(filas, columnas):
    """Baraja las paredes. Tira cada una si separa dos zonas que aún no se tocan."""
    lab = Laberinto(filas, columnas)
    n = filas * columnas
    paredes = [(i, j) for i in range(n) for j in lab.vecinas(i) if j > i]
    for i in range(len(paredes) - 1, 0, -1):
        j = azar(i + 1)
        paredes[i], paredes[j] = paredes[j], paredes[i]
    padre = list(range(n))

    def jefe(i):
        while padre[i] != i:
            padre[i] = padre[padre[i]]
            i = padre[i]
        return i

    for a, b in paredes:
        if jefe(a) != jefe(b):
            padre[jefe(a)] = jefe(b)
            lab.abre(a, b)
    return lab
# @fin


# @parte bfs
def resuelve(lab):
    """De la primera celda a la última. Devuelve el camino y las celdas miradas, en orden."""
    meta = len(lab.pasa) - 1
    viene, cola, miradas = {0: None}, deque([0]), []
    while cola:
        i = cola.popleft()
        miradas.append(i)
        if i == meta:
            break
        for j in lab.vecinas(i):
            if j in lab.pasa[i] and j not in viene:
                viene[j] = i
                cola.append(j)
    camino, i = [], meta
    while i is not None:
        camino.append(i)
        i = viene[i]
    return camino[::-1], miradas
# @fin


def callejones(lab):
    return sum(len(p) == 1 for p in lab.pasa)


# @parte compara
def compara(n):
    sale = []
    for nombre, genera in ("dfs", con_dfs), ("kruskal", con_kruskal):
        camino = cierres = mira = 0
        for _ in range(20):
            lab = genera(n, n)
            c, m = resuelve(lab)
            camino, mira, cierres = camino + len(c), mira + len(m), cierres + callejones(lab)
        sale.append(f"{nombre}: camino {camino // 20}, callejones {100 * cierres // (20 * n * n)}%, mira {mira // 20}")
    return "\n".join(sale)
# @fin


# @parte sudoku
def lee(texto):
    return [int(x) if x.isdigit() else 0 for x in texto]


def cabe(g, i, x):
    """¿Puede ir x en la casilla i? Mira su fila, su columna y su cuadro."""
    f, c = divmod(i, 9)
    f0, c0 = f // 3 * 3, c // 3 * 3
    return all(g[f * 9 + k] != x and g[k * 9 + c] != x and g[(f0 + k // 3) * 9 + c0 + k % 3] != x for k in range(9))


class Sudoku:
    def __init__(self, g):
        self.g, self.puestos, self.pasos = g, 0, []

    def resuelve(self, i=0):
        while i < 81 and self.g[i]:
            i += 1
        if i == 81:
            return True
        for x in range(1, 10):
            if cabe(self.g, i, x):
                self.g[i] = x
                self.puestos += 1
                if self.resuelve(i + 1):
                    return True
                self.g[i] = 0                               # vuelta atrás
        return False
# @fin

    # @parte rapido
    def rapido(self):
        mejor, opciones = -1, None
        for i in range(81):                                 # la casilla vacía con menos opciones
            if not self.g[i]:
                caben = [x for x in range(1, 10) if cabe(self.g, i, x)]
                if opciones is None or len(caben) < len(opciones):
                    mejor, opciones = i, caben
        if opciones is None:
            return True
        for x in opciones:                                  # si no hay ninguna, se vuelve atrás ya
            self.pon(mejor, x)
            if self.rapido():
                return True
            self.g[mejor] = 0
            self.pasos.append(f"quita {mejor}")
        return False

    def pon(self, i, x):
        self.g[i] = x
        self.puestos += 1
        self.pasos.append(f"pon {i} {x}")
    # @fin

    # @parte soluciones
    def cuenta(self, tope=2):
        """Cuántas soluciones hay, sin pasar de tope."""
        vacias = [(sum(cabe(self.g, i, x) for x in range(1, 10)), i) for i in range(81) if not self.g[i]]
        if not vacias:
            return 1
        _, i = min(vacias)
        hay = 0
        for x in range(1, 10):
            if hay < tope and cabe(self.g, i, x):
                self.g[i] = x
                hay += self.cuenta(tope - hay)
                self.g[i] = 0
        return hay
    # @fin

    def dibuja(self):
        filas = ["".join(map(str, self.g[f * 9:f * 9 + 9])) for f in range(9)]
        return "\n".join(f"{x[:3]} {x[3:6]} {x[6:]}" for x in filas)


def choca(g):
    """¿Hay ya dos números iguales que se ven?"""
    for i, x in enumerate(g):
        if x:
            g[i] = 0
            bien = cabe(g, i, x)
            g[i] = x
            if not bien:
                return True
    return False


GENERA = {"dfs": con_dfs, "kruskal": con_kruskal}
actual = None


def orden_genera(cual, s, filas, columnas):
    global semilla, actual
    semilla = int(s)
    actual = GENERA[cual](int(filas), int(columnas))
    return actual.dibuja()


def orden_resuelve():
    camino, miradas = resuelve(actual)
    return f"camino {len(camino)}, mira {len(miradas)}\n{actual.dibuja(camino)}"


def orden_compara(s, n):
    global semilla
    semilla = int(s)
    return compara(int(n))


def orden_sudoku(texto, metodo):
    s = Sudoku(lee(texto))
    if choca(s.g) or not metodo(s):
        return "sin solucion"
    return f"{s.dibuja()}\npuestos {s.puestos}"


def orden_soluciones(texto):
    s = Sudoku(lee(texto))
    return "ninguna" if choca(s.g) else ["ninguna", "una", "varias"][s.cuenta()]


def orden_graba(cual, s, filas, columnas):
    orden_genera(cual, s, filas, columnas)
    camino, miradas = resuelve(actual)
    return "\n".join([f"laberinto {filas} {columnas}", *actual.pasos, *(f"mira {i}" for i in miradas), "camino " + " ".join(map(str, camino))])


def orden_graba_sudoku(texto):
    s = Sudoku(lee(texto))
    s.rapido()
    return "\n".join([f"sudoku {texto}", *s.pasos])


ORDENES = {
    "dfs": lambda *a: orden_genera("dfs", *a),
    "kruskal": lambda *a: orden_genera("kruskal", *a),
    "datos": lambda: f"pasillos {sum(map(len, actual.pasa)) // 2}, callejones {callejones(actual)}",
    "resuelve": orden_resuelve,
    "compara": orden_compara,
    "sudoku": lambda t: orden_sudoku(t, Sudoku.resuelve),
    "rapido": lambda t: orden_sudoku(t, Sudoku.rapido),
    "soluciones": orden_soluciones,
    "graba": orden_graba,
    "graba-sudoku": orden_graba_sudoku,
}
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        print(ORDENES[partes[0]](*partes[1:]))
