# Buscador con autocompletado y corrector: solución.
import math
import sys
import time
import unicodedata


# @parte normaliza
def palabras(texto):
    limpio = ""
    for c in unicodedata.normalize("NFD", texto.lower()):   # á se separa en a y su tilde
        if unicodedata.category(c) == "Mn":
            continue                                        # la tilde, fuera
        limpio += c if c.isalnum() and c.isascii() else " "
    return limpio.split()
# @fin


# @parte indice
class Indice:
    def __init__(self):
        self.donde = {}                                     # palabra -> {documento: veces}
        self.documentos = 0

    def agrega(self, numero, texto):
        self.documentos += 1
        for p in palabras(texto):
            veces = self.donde.setdefault(p, {})
            veces[numero] = veces.get(numero, 0) + 1

    def con_todas(self, consulta):
        listas = [self.donde.get(p, {}) for p in palabras(consulta)]
        if not listas:
            return []
        listas.sort(key=len)                                # empieza por la palabra más rara
        return sorted(d for d in listas[0] if all(d in otra for otra in listas[1:]))
# @fin


# @parte busca
def busca(indice, consulta):
    puntos = {}
    for d in indice.con_todas(consulta):
        puntos[d] = 0
        for p in palabras(consulta):
            veces, en = indice.donde[p][d], len(indice.donde[p])
            rareza = math.log(1 + indice.documentos / en)
            puntos[d] += veces / (veces + 1) * rareza       # repetir ayuda, pero cada vez menos
    return sorted(puntos.items(), key=lambda x: (-math.floor(x[1] * 1000 + 0.5), x[0]))
# @fin


# @parte trie
class Nodo:
    def __init__(self):
        self.hijos = {}
        self.veces = 0                                      # cuántas veces acaba aquí una palabra


class Trie:
    def __init__(self):
        self.raiz = Nodo()

    def agrega(self, palabra):
        n = self.raiz
        for c in palabra:
            n = n.hijos.setdefault(c, Nodo())
        n.veces += 1

    def completa(self, prefijo, cuantas=5):
        n = self.raiz
        for c in prefijo:
            if c not in n.hijos:
                return []
            n = n.hijos[c]
        halladas = []

        def recorre(n, palabra):
            if n.veces:
                halladas.append((-n.veces, palabra))
            for c, hijo in n.hijos.items():
                recorre(hijo, palabra + c)

        recorre(n, prefijo)
        return [p for _, p in sorted(halladas)[:cuantas]]
# @fin


# @parte distancia
def siguiente_fila(fila, a, c):
    """La fila de la tabla al añadir la letra c a la otra palabra."""
    nueva = [fila[0] + 1]
    for j in range(1, len(a) + 1):
        nueva.append(min(nueva[j - 1] + 1, fila[j] + 1, fila[j - 1] + (a[j - 1] != c)))
    return nueva


def distancia(a, b):
    fila = list(range(len(a) + 1))
    for c in b:
        fila = siguiente_fila(fila, a, c)
    return fila[-1]


def corrige(trie, palabra, tope=2):
    mejor = None

    def baja(n, escrita, fila):
        nonlocal mejor
        if n.veces and fila[-1] <= tope:
            candidata = (fila[-1], -n.veces, escrita)       # más cerca, más usada, antes en el alfabeto
            mejor = candidata if mejor is None else min(mejor, candidata)
        if min(fila) <= tope:                               # si ya se ha pasado, esta rama no sirve
            for c, hijo in n.hijos.items():
                baja(hijo, escrita + c, siguiente_fila(fila, palabra, c))

    baja(trie.raiz, "", list(range(len(palabra) + 1)))
    return mejor[2] if mejor else "nada"
# @fin


# @parte bloom
class Bloom:
    def __init__(self, bits=1024, cuantos=3):
        self.bits, self.cuantos = [False] * bits, cuantos

    def _sitios(self, palabra):
        a, b = 7, 11
        for c in palabra:
            a = (a * 31 + ord(c)) % 1000003
            b = (b * 131 + ord(c)) % 999983
        return [(a + i * b) % len(self.bits) for i in range(self.cuantos)]

    def agrega(self, palabra):
        for s in self._sitios(palabra):
            self.bits[s] = True

    def quiza(self, palabra):
        return all(self.bits[s] for s in self._sitios(palabra))
# @fin


# @parte mide
def mide(n):
    silabas, s = "ca sa pe rro ga to lu na ma re mon te rio so la".split(), 2026
    textos = []
    for _ in range(n):
        texto = []
        for _ in range(20):                                 # 20 palabras de 3 sílabas
            palabra = ""
            for _ in range(3):
                s = s * 48271 % 2147483647
                palabra += silabas[s % len(silabas)]
            texto.append(palabra)
        textos.append(" ".join(texto))
    indice = Indice()
    t = time.perf_counter()
    for i, x in enumerate(textos):
        indice.agrega(i, x)
    prepara, consulta = time.perf_counter() - t, "casape rrogato"
    t = time.perf_counter()
    for _ in range(100):
        con = indice.con_todas(consulta)
    con_indice = time.perf_counter() - t
    t = time.perf_counter()
    sin = [i for i, x in enumerate(textos) if all(p in x.split() for p in consulta.split())]
    sin_indice = time.perf_counter() - t
    return (f"{len(con)} encontrados, {'igual' if con == sin else 'DISTINTO'} sin indice\n"
            f"preparar {prepara * 1000:.0f} ms\nbuscar con indice {con_indice * 10000:.0f} us, sin indice {sin_indice * 1e6:.0f} us")
# @fin


indice, trie, bloom = Indice(), Trie(), Bloom()


def orden_doc(numero, *texto):
    indice.agrega(int(numero), " ".join(texto))
    for p in palabras(" ".join(texto)):
        trie.agrega(p)
        bloom.agrega(p)


ORDENES = {
    "normaliza": lambda *xs: " ".join(palabras(" ".join(xs))),
    "doc": orden_doc,
    "con": lambda *xs: " ".join(map(str, indice.con_todas(" ".join(xs)))) or "nada",
    "busca": lambda *xs: "\n".join(f"{d} {math.floor(p * 1000 + 0.5)}" for d, p in busca(indice, " ".join(xs))) or "nada",
    "completa": lambda x: " ".join(trie.completa(x)) or "nada",
    "distancia": lambda a, b: str(distancia(a, b)),
    "corrige": lambda x: corrige(trie, x),
    "quiza": lambda x: "quiza" if bloom.quiza(x) else "no",
    "mide": lambda n: mide(int(n)),
}
sys.stdin.reconfigure(encoding="utf-8")
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](*partes[1:])
        if sale:
            print(sale)
