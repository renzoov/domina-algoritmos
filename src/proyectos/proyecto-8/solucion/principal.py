# Base de datos clave-valor: solución.
import os
import struct
import sys
import time
from bisect import bisect_left, bisect_right
from collections import OrderedDict

semilla = 2026


def azar(tope):
    global semilla
    semilla = semilla * 48271 % 2147483647
    return semilla % tope


# @parte hash
class Hash:
    """Cubetas con listas. Cuando hay más de 3 claves por cada 4 cubetas, el doble de cubetas."""

    def __init__(self):
        self.cubetas, self.cuantas, self.miradas = [[] for _ in range(8)], 0, 0

    def cubeta(self, clave):
        h = 0
        for b in clave.encode():
            h = (h * 31 + b) % 1000003
        return self.cubetas[h % len(self.cubetas)]

    def busca(self, clave):
        """La pareja [clave, valor], o None."""
        for pareja in self.cubeta(clave):
            self.miradas += 1
            if pareja[0] == clave:
                return pareja

    def pon(self, clave, valor):
        pareja = self.busca(clave)
        if pareja:
            pareja[1] = valor
            return
        self.cubeta(clave).append([clave, valor])
        self.cuantas += 1
        if self.cuantas * 4 > len(self.cubetas) * 3:
            todas = [p for c in self.cubetas for p in c]
            self.cubetas = [[] for _ in range(2 * len(self.cubetas))]
            for p in todas:                                 # cada una puede cambiar de cubeta
                self.cubeta(p[0]).append(p)

    def dame(self, clave):
        pareja = self.busca(clave)
        return pareja and pareja[1]

    def borra(self, clave):
        pareja = self.busca(clave)
        if pareja:
            self.cubeta(clave).remove(pareja)
            self.cuantas -= 1
        return pareja is not None

    def rango(self, desde, hasta):
        """Aquí no hay orden: hay que mirarlas todas."""
        self.miradas += self.cuantas
        return sorted((k, v) for c in self.cubetas for k, v in c if desde <= k <= hasta)

    def datos(self):
        return f"{self.cuantas} claves, {len(self.cubetas)} cubetas, la mas llena {max(map(len, self.cubetas))}"

    def cierra(self):
        pass
# @fin


# @parte skip
class Skip:
    """Lista ordenada con atajos. Cada nodo es [clave, valor, siguientes], uno por nivel."""

    def __init__(self):
        self.cabeza, self.cuantas, self.miradas = [None, None, [None]], 0, 0

    def antes(self, clave):
        """En cada nivel, el último nodo con clave menor."""
        nodo, sale = self.cabeza, []
        for nivel in range(len(self.cabeza[2]) - 1, -1, -1):
            while nodo[2][nivel]:
                self.miradas += 1
                if nodo[2][nivel][0] >= clave:
                    break
                nodo = nodo[2][nivel]
            sale.append(nodo)
        return sale[::-1]

    def busca(self, clave):
        nodo = self.antes(clave)[0][2][0]
        return nodo if nodo and nodo[0] == clave else None

    def pon(self, clave, valor):
        previos = self.antes(clave)
        nodo = previos[0][2][0]
        if nodo and nodo[0] == clave:
            nodo[1] = valor
            return
        alto = 1
        while alto < 16 and azar(2):                        # cara o cruz para subir un nivel
            alto += 1
        nuevo = [clave, valor, [None] * alto]
        while len(self.cabeza[2]) < alto:
            self.cabeza[2].append(None)
            previos.append(self.cabeza)
        for nivel in range(alto):
            nuevo[2][nivel], previos[nivel][2][nivel] = previos[nivel][2][nivel], nuevo
        self.cuantas += 1

    def dame(self, clave):
        nodo = self.busca(clave)
        return nodo and nodo[1]

    def borra(self, clave):
        nodo = self.busca(clave)
        if not nodo:
            return False
        for nivel, previo in enumerate(self.antes(clave)[:len(nodo[2])]):
            previo[2][nivel] = nodo[2][nivel]
        self.cuantas -= 1
        return True
    # @fin

    # @parte rango
    def rango(self, desde, hasta):
        """Se busca la primera y se sigue por el nivel de abajo."""
        nodo, sale = self.antes(desde)[0][2][0], []
        while nodo and nodo[0] <= hasta:
            self.miradas += 1
            sale.append((nodo[0], nodo[1]))
            nodo = nodo[2][0]
        return sale
    # @fin

    def datos(self):
        return f"{self.cuantas} claves, {len(self.cabeza[2])} niveles"

    def cierra(self):
        pass


# @parte pagina
LARGO_CLAVE, LARGO_VALOR = 15, 31                           # y un byte más, que dice cuánto se usa


class Nodo:
    """Una página. En una hoja, otro = la hoja siguiente. En un nodo interno, hijos."""

    def __init__(self, pagina, hoja, claves=(), valores=(), hijos=(), sigue=0):
        self.pagina, self.hoja, self.sigue, self.sucio = pagina, hoja, sigue, True
        self.claves, self.valores, self.hijos = list(claves), list(valores), list(hijos)

    def a_bytes(self):
        sale = struct.pack(">BHIx", self.hoja, len(self.claves), self.sigue if self.hoja else self.hijos[0])
        for i, clave in enumerate(self.claves):
            sale += struct.pack("16p", clave.encode())      # 16p: un byte con el largo y 15 de sitio
            sale += struct.pack("32p", self.valores[i].encode()) if self.hoja else struct.pack(">I", self.hijos[i + 1])
        return sale


def de_bytes(pagina, datos):
    hoja, n, otro = struct.unpack_from(">BHI", datos)
    nodo = Nodo(pagina, bool(hoja), sigue=otro if hoja else 0, hijos=[] if hoja else [otro])
    for i in range(n):
        donde = 8 + i * (48 if hoja else 20)
        nodo.claves.append(struct.unpack_from("16p", datos, donde)[0].decode())
        if hoja:
            nodo.valores.append(struct.unpack_from("32p", datos, donde + 16)[0].decode())
        else:
            nodo.hijos.append(struct.unpack_from(">I", datos, donde + 16)[0])
    nodo.sucio = False
    return nodo
# @fin


# @parte cache
class Paginas:
    """El archivo, partido en páginas iguales, con las últimas usadas en memoria."""

    def __init__(self, archivo, tamano, caben=64):
        self.archivo, self.tamano, self.caben = archivo, tamano, caben
        self.memoria, self.leidas = OrderedDict(), 0        # de la más olvidada a la más reciente

    def lee(self, pagina):
        if pagina in self.memoria:
            self.memoria.move_to_end(pagina)
            return self.memoria[pagina]
        self.archivo.seek(pagina * self.tamano)
        self.leidas += 1
        nodo = de_bytes(pagina, self.archivo.read(self.tamano))
        self.recuerda(nodo)
        return nodo

    def guarda(self, nodo):
        """No escribe todavía: la marca como cambiada."""
        nodo.sucio = True
        self.recuerda(nodo)

    def recuerda(self, nodo):
        self.memoria[nodo.pagina] = nodo
        self.memoria.move_to_end(nodo.pagina)
        if len(self.memoria) > self.caben:
            self.escribe(self.memoria.popitem(last=False)[1])

    def escribe(self, nodo):
        if nodo.sucio:
            self.archivo.seek(nodo.pagina * self.tamano)
            self.archivo.write(nodo.a_bytes().ljust(self.tamano, b"\0"))
            nodo.sucio = False

    def vacia(self):
        for nodo in self.memoria.values():
            self.escribe(nodo)
        self.memoria.clear()
# @fin


# @parte arbol
class Disco:
    """Árbol B+: los valores, solo en las hojas, y las hojas enlazadas."""

    def __init__(self, nombre, tamano=0, caben=64):
        nuevo = tamano > 0
        self.archivo = open(nombre, "w+b" if nuevo else "r+b")
        if nuevo:
            self.raiz, self.cuantas, self.usadas = 1, 0, 2  # la página 0 es la portada
        else:
            firma, tamano, self.raiz, self.cuantas, self.usadas = struct.unpack(">4sIIII", self.archivo.read(20))
        self.paginas = Paginas(self.archivo, tamano, caben)
        self.caben = {True: (tamano - 8) // 48, False: (tamano - 8) // 20}
        if nuevo:
            self.paginas.guarda(Nodo(1, True))

    def hoja(self, clave):
        nodo = self.paginas.lee(self.raiz)
        while not nodo.hoja:
            nodo = self.paginas.lee(nodo.hijos[bisect_right(nodo.claves, clave)])
        return nodo

    def dame(self, clave):
        nodo = self.hoja(clave)
        i = bisect_left(nodo.claves, clave)
        return nodo.valores[i] if nodo.claves[i:i + 1] == [clave] else None

    def pon(self, clave, valor):
        partido = self.mete(self.raiz, clave, valor)
        if partido:                                         # se partió la raíz: el árbol crece por arriba
            self.paginas.guarda(Nodo(self.pagina_nueva(), False, [partido[0]], hijos=[self.raiz, partido[1]]))
            self.raiz = self.usadas - 1

    def mete(self, pagina, clave, valor):
        """Si la página se parte, devuelve la clave que sube y la página nueva."""
        nodo = self.paginas.lee(pagina)
        if nodo.hoja:
            i = bisect_left(nodo.claves, clave)
            if nodo.claves[i:i + 1] == [clave]:
                nodo.valores[i] = valor
            else:
                nodo.claves.insert(i, clave)
                nodo.valores.insert(i, valor)
                self.cuantas += 1
        else:
            i = bisect_right(nodo.claves, clave)
            partido = self.mete(nodo.hijos[i], clave, valor)
            if not partido:
                return None
            nodo.claves.insert(i, partido[0])
            nodo.hijos.insert(i + 1, partido[1])
        sale = self.parte(nodo) if len(nodo.claves) > self.caben[nodo.hoja] else None
        self.paginas.guarda(nodo)
        return sale

    def parte(self, nodo):
        m = len(nodo.claves) // 2
        sube, nueva = nodo.claves[m], self.pagina_nueva()
        if nodo.hoja:                                       # en las hojas, la que sube también se queda
            otro = Nodo(nueva, True, nodo.claves[m:], nodo.valores[m:], sigue=nodo.sigue)
            nodo.valores, nodo.sigue = nodo.valores[:m], nueva
        else:
            otro = Nodo(nueva, False, nodo.claves[m + 1:], hijos=nodo.hijos[m + 1:])
            nodo.hijos = nodo.hijos[:m + 1]
        nodo.claves = nodo.claves[:m]
        self.paginas.guarda(otro)
        return sube, nueva

    def pagina_nueva(self):
        self.usadas += 1
        return self.usadas - 1

    def borra(self, clave):
        """Se quita de su hoja. Las páginas no se juntan, aunque queden vacías."""
        nodo = self.hoja(clave)
        i = bisect_left(nodo.claves, clave)
        if nodo.claves[i:i + 1] != [clave]:
            return False
        del nodo.claves[i], nodo.valores[i]
        self.cuantas -= 1
        self.paginas.guarda(nodo)
        return True

    def altura(self):
        nodo, alto = self.paginas.lee(self.raiz), 1
        while not nodo.hoja:
            nodo, alto = self.paginas.lee(nodo.hijos[0]), alto + 1
        return alto

    def datos(self):
        return f"{self.cuantas} claves, altura {self.altura()}, {self.usadas} paginas de {self.paginas.tamano}"

    def cierra(self):
        self.paginas.vacia()
        self.archivo.seek(0)
        self.archivo.write(struct.pack(">4sIIII", b"DA8\0", self.paginas.tamano, self.raiz, self.cuantas, self.usadas).ljust(self.paginas.tamano, b"\0"))
        self.archivo.close()
    # @fin

    # @parte rango_disco
    def rango(self, desde, hasta):
        """Se baja una vez y se sigue de hoja en hoja."""
        nodo, sale = self.hoja(desde), []
        while True:
            for clave, valor in zip(nodo.claves, nodo.valores):
                if clave > hasta:
                    return sale
                if clave >= desde:
                    sale.append((clave, valor))
            if not nodo.sigue:
                return sale
            nodo = self.paginas.lee(nodo.sigue)
    # @fin


def clave_al_azar(tope):
    return f"k{azar(tope):06}"


TEMPORAL = "temporal.db"


# @parte prueba_cache
def prueba_cache(n):
    """De cada 5 búsquedas, 4 son de unas pocas claves muy pedidas."""
    disco = Disco(TEMPORAL, 512)
    claves = [clave_al_azar(1000000) for _ in range(n)]
    for clave in claves:
        disco.pon(clave, "v")
    pide = [claves[azar(n // 50) if azar(5) else azar(n)] for _ in range(2000)]
    sale = []
    for caben in 2, 8, 32, 128:
        disco.paginas.vacia()
        disco.paginas.caben, disco.paginas.leidas = caben, 0
        for clave in pide:
            disco.dame(clave)
        sale.append(f"cache {caben}: {disco.paginas.leidas} leidas")
    disco.cierra()
    os.remove(TEMPORAL)
    return "\n".join(sale)
# @fin


# @parte compara
def compara(n):
    claves = [clave_al_azar(1000000) for _ in range(n)]
    pide = [claves[azar(n)] for _ in range(1000)]
    orden = sorted(set(claves))
    medio = len(orden) // 2
    sale = []
    for nombre, almacen in ("hash", Hash()), ("skip", Skip()), ("disco", Disco(TEMPORAL, 4096, 8)):
        for clave in claves:
            almacen.pon(clave, "v")
        trabajo = lambda: almacen.paginas.leidas if nombre == "disco" else almacen.miradas
        antes = trabajo()
        for clave in pide:
            almacen.dame(clave)
        despues = trabajo()
        almacen.rango(orden[medio], orden[medio + 99])
        que = "paginas" if nombre == "disco" else "claves"
        sale.append(f"{nombre}: 1000 busquedas {despues - antes} {que}, rango {trabajo() - despues} {que}")
        almacen.cierra()
    os.remove(TEMPORAL)
    return "\n".join(sale)
# @fin


# @parte azar
def prueba_azar(n):
    for nombre in "hash", "skip", "disco":
        almacen = {"hash": Hash, "skip": Skip, "disco": lambda: Disco(TEMPORAL, 256, 3)}[nombre]()
        espejo = {}
        for vez in range(n):
            clave, que = clave_al_azar(150), azar(20)
            if que < 11:
                almacen.pon(clave, f"v{vez}")
                espejo[clave] = f"v{vez}"
                bien = True
            elif que < 15:
                bien = almacen.borra(clave) == (espejo.pop(clave, None) is not None)
            elif que < 18:
                bien = almacen.dame(clave) == espejo.get(clave)
            elif que == 18:
                hasta = clave_al_azar(150)
                bien = almacen.rango(clave, hasta) == sorted(p for p in espejo.items() if clave <= p[0] <= hasta)
            else:                                           # cerrar y volver a abrir no debe cambiar nada
                if nombre == "disco":
                    almacen.cierra()
                    almacen = Disco(TEMPORAL, caben=3)
                bien = True
            if not bien or almacen.cuantas != len(espejo):
                return f"falla {nombre} en la {vez}: {clave}"
        almacen.cierra()
    os.remove(TEMPORAL)
    return "bien"
# @fin


# @parte mide
def mide(n):
    claves = [clave_al_azar(1000000) for _ in range(n)]
    sale = []
    for nombre, crea in ("hash", Hash), ("skip", Skip), ("disco", lambda: Disco(TEMPORAL, 4096)):
        almacen, t0 = crea(), time.perf_counter()
        for clave in claves:
            almacen.pon(clave, "v")
        t1 = time.perf_counter()
        for clave in claves:
            almacen.dame(clave)
        t2 = time.perf_counter()
        almacen.cierra()
        sale.append(f"{nombre}: guardar {(t1 - t0) * 1000:.0f} ms, buscar {(t2 - t1) * 1000:.0f} ms")
    os.remove(TEMPORAL)
    return "\n".join(sale)
# @fin


almacen = None


def con_semilla(hace, s, n):
    global semilla
    semilla = int(s)
    return hace(int(n))


def orden_crea(que, archivo="", pagina="0"):
    global almacen, semilla
    semilla = 2026                                          # los niveles de la skip list, siempre iguales
    almacen = Hash() if que == "hash" else Skip() if que == "skip" else Disco(archivo, int(pagina))


def orden_abre(archivo):
    global almacen
    almacen = Disco(archivo)


def orden_pon(clave, *valor):
    valor = " ".join(valor)
    if isinstance(almacen, Disco) and (len(clave.encode()) > LARGO_CLAVE or len(valor.encode()) > LARGO_VALOR):
        return "no cabe"
    almacen.pon(clave, valor)


ORDENES = {
    "crea": orden_crea,
    "abre": orden_abre,
    "cierra": lambda: almacen.cierra(),
    "pon": orden_pon,
    "dame": lambda k: almacen.dame(k) or "no esta",
    "borra": lambda k: "si" if almacen.borra(k) else "no",
    "rango": lambda a, b: "\n".join(f"{k} {v}" for k, v in almacen.rango(a, b)) or "ninguna",
    "datos": lambda: almacen.datos(),
    "cache": lambda s, n: con_semilla(prueba_cache, s, n),
    "compara": lambda s, n: con_semilla(compara, s, n),
    "azar": lambda s, n: con_semilla(prueba_azar, s, n),
    "mide": lambda s, n: con_semilla(mide, s, n),
}
sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](*partes[1:])
        if sale:
            print(sale)
