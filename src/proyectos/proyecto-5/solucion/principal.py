# Compresor de archivos: solución.
import gzip
import heapq
import sys
import time


# @parte bytes
def nombre(b):
    """Un byte, para leerlo: la letra si se puede ver, y si no, en hexadecimal."""
    return chr(b) if 33 <= b <= 126 else f"{b:02x}"


def hexadecimal(datos):
    return "".join(f"{b:02x}" for b in datos)


def desde_hexadecimal(texto):
    return bytes(int(texto[i:i + 2], 16) for i in range(0, len(texto), 2))
# @fin


# @parte huffman
def largos(datos):
    """De cada byte que aparece, cuántos bits mide su código."""
    veces = [0] * 256
    for b in datos:
        veces[b] += 1
    monton = [(v, b, [b]) for b, v in enumerate(veces) if v]    # (veces, turno, bytes que cuelgan)
    largo = {b: 0 for _, b, _ in monton}
    if len(largo) == 1:
        return {monton[0][1]: 1}
    heapq.heapify(monton)
    turno = 256
    while len(monton) > 1:
        v1, _, unos = heapq.heappop(monton)
        v2, _, otros = heapq.heappop(monton)
        for b in unos + otros:                                  # todos bajan un piso
            largo[b] += 1
        heapq.heappush(monton, (v1 + v2, turno, unos + otros))
        turno += 1
    return largo


def codigos(largo):
    """Los códigos, solo a partir de los largos: por orden, sumando uno."""
    sale, codigo, antes = {}, 0, 0
    for b in sorted(largo, key=lambda b: (largo[b], b)):
        codigo <<= largo[b] - antes
        sale[b] = f"{codigo:0{largo[b]}b}"
        codigo, antes = codigo + 1, largo[b]
    return sale
# @fin


# @parte lz77
VENTANA, MINIMO, MAXIMO, INTENTOS = 4096, 3, 18, 64


def fichas(datos):
    """Bytes sueltos y copias (distancia, largo)."""
    vistos, sale, i = {}, [], 0                                 # vistos: trío de bytes -> posiciones
    while i < len(datos):
        mejor, distancia = 0, 0
        for p in reversed(vistos.get(datos[i:i + 3], [])[-INTENTOS:]):
            if i - p > VENTANA:
                break
            n = 0
            while n < MAXIMO and i + n < len(datos) and datos[p + n] == datos[i + n]:
                n += 1
            if n > mejor:
                mejor, distancia = n, i - p
        avanza = 1
        if mejor >= MINIMO:
            sale.append((distancia, mejor))
            avanza = mejor
        else:
            sale.append(datos[i])
        for k in range(i, min(i + avanza, len(datos) - 2)):
            vistos.setdefault(datos[k:k + 3], []).append(k)
        i += avanza
    return sale


def deshace(fichas):
    sale = bytearray()
    for f in fichas:
        if isinstance(f, int):
            sale.append(f)
        else:
            for _ in range(f[1]):                               # byte a byte: la copia puede pisarse a sí misma
                sale.append(sale[-f[0]])
    return bytes(sale)
# @fin


# @parte junta
def lz_a_bytes(datos):
    """Grupos de 8 fichas. Delante, un byte que dice cuáles son copias."""
    sale, fs = bytearray(), fichas(datos)
    for i in range(0, len(fs), 8):
        marca, grupo = 0, bytearray()
        for k, f in enumerate(fs[i:i + 8]):
            if isinstance(f, int):
                grupo.append(f)
            else:                                               # 12 bits de distancia y 4 de largo
                marca |= 1 << k
                junto = (f[0] - 1) << 4 | (f[1] - MINIMO)
                grupo += bytes([junto >> 8, junto & 255])
        sale.append(marca)
        sale += grupo
    return bytes(sale)


def bytes_a_lz(datos):
    fs, i = [], 0
    while i < len(datos):
        marca = datos[i]
        i += 1
        for k in range(8):
            if i >= len(datos):
                break
            if marca >> k & 1:
                junto = datos[i] << 8 | datos[i + 1]
                fs.append(((junto >> 4) + 1, (junto & 15) + MINIMO))
                i += 2
            else:
                fs.append(datos[i])
                i += 1
    return deshace(fs)


def huff_a_bytes(datos):
    """Cuántos bytes son, la tabla de largos y los bits, de ocho en ocho."""
    if not datos:
        return bytes(4)
    largo = largos(datos)
    codigo = codigos(largo)
    bits = "".join(codigo[b] for b in datos)
    bits += "0" * (-len(bits) % 8)                              # se rellena hasta completar el último byte
    tabla = bytes(x for b in sorted(largo) for x in (b, largo[b]))
    return len(datos).to_bytes(4, "big") + bytes([len(largo) - 1]) + tabla + bytes(int(bits[i:i + 8], 2) for i in range(0, len(bits), 8))


def bytes_a_huff(datos):
    total = int.from_bytes(datos[:4], "big")
    if not total:
        return b""
    fin = 5 + 2 * (datos[4] + 1)
    de_codigo = {c: b for b, c in codigos({datos[i]: datos[i + 1] for i in range(5, fin, 2)}).items()}
    sale, llevo = bytearray(), ""
    for x in datos[fin:]:
        for bit in f"{x:08b}":
            llevo += bit
            if llevo in de_codigo and len(sale) < total:
                sale.append(de_codigo[llevo])
                llevo = ""
    return bytes(sale)


FIRMA = b"DA1"


def comprime(datos):
    return FIRMA + huff_a_bytes(lz_a_bytes(datos))


def descomprime(datos):
    if datos[:3] != FIRMA:
        raise ValueError("no es un archivo de este programa")
    return bytes_a_lz(bytes_a_huff(datos[3:]))
# @fin


# @parte etapas
def etapas(datos):
    pon = lambda nombre, n: f"{nombre} {n} bytes, {100 * n // max(1, len(datos))}%"
    return "\n".join([pon("original", len(datos)), pon("solo lz77", len(lz_a_bytes(datos))),
                      pon("solo huffman", len(huff_a_bytes(datos))), pon("los dos", len(comprime(datos)))])
# @fin


# @parte azar
def azar(s, n):
    def dado(tope):
        nonlocal s
        s = s * 48271 % 2147483647
        return s % tope

    for vez in range(n):
        letras = [1, 2, 4, 256][vez % 4]                        # todo igual, casi igual, pocas letras, ruido
        datos = bytes(dado(letras) for _ in range(dado(300)))
        if descomprime(comprime(datos)) != datos:
            return f"falla en el {vez}: {hexadecimal(datos)}"
    return "bien"
# @fin


# @parte gzip
def compara_gzip(datos):
    def mide(hace):
        t = time.perf_counter()
        sale = hace(datos)
        return f"{len(sale)} bytes en {(time.perf_counter() - t) * 1000:.0f} ms"

    return f"mio {mide(comprime)}\ngzip {mide(gzip.compress)}"
# @fin


def lee(archivo):
    with open(archivo, "rb") as f:
        return f.read()


def escribe(archivo, datos):
    with open(archivo, "wb") as f:
        f.write(datos)


def orden_huffman(*xs):
    datos = " ".join(xs).encode()
    cod = codigos(largos(datos))
    filas = [f"{nombre(b)} {datos.count(b)} {cod[b]}" for b in sorted(cod, key=lambda b: (len(cod[b]), b))]
    return "\n".join(filas + [f"{8 * len(datos)} bits -> {sum(len(cod[b]) for b in datos)}"])


def orden_guarda(archivo, destino):
    datos = lee(archivo)
    sale = comprime(datos)
    escribe(destino, sale)
    return f"{len(datos)} -> {len(sale)} bytes"


def orden_abre(archivo, destino):
    try:
        datos = descomprime(lee(archivo))
    except ValueError as e:
        return str(e)
    escribe(destino, datos)
    return f"{len(datos)} bytes"


ORDENES = {
    "bytes": lambda *xs: " ".join(f"{b:02x}" for b in " ".join(xs).encode()),
    "huffman": orden_huffman,
    "lz77": lambda *xs: " ".join(nombre(f) if isinstance(f, int) else f"({f[0]},{f[1]})" for f in fichas(" ".join(xs).encode())),
    "comprime": lambda *xs: hexadecimal(comprime(" ".join(xs).encode())),
    "descomprime": lambda x: descomprime(desde_hexadecimal(x)).decode(),
    "guarda": orden_guarda,
    "abre": orden_abre,
    "iguales": lambda a, b: "si" if lee(a) == lee(b) else "no",
    "etapas": lambda a: etapas(lee(a)),
    "azar": lambda s, n: azar(int(s), int(n)),
    "gzip": lambda a: compara_gzip(lee(a)),
}
sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](*partes[1:])
        if sale:
            print(sale)
