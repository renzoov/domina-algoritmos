# Comparador de textos como el de Git: solución.
import sys
import time


# @parte comun
def tabla(a, b):
    """t[i][j]: cuántas líneas comunes hay desde a[i] y b[j] hasta el final."""
    t = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) - 1, -1, -1):
        for j in range(len(b) - 1, -1, -1):
            t[i][j] = t[i + 1][j + 1] + 1 if a[i] == b[j] else max(t[i + 1][j], t[i][j + 1])
    return t


def comun(a, b):
    t, i, j, sale = tabla(a, b), 0, 0, []
    while i < len(a) and j < len(b):
        if a[i] == b[j]:
            sale.append(a[i])
            i, j = i + 1, j + 1
        elif t[i + 1][j] >= t[i][j + 1]:
            i += 1
        else:
            j += 1
    return sale
# @fin


# @parte myers
def baja(v, k, d, o):
    """¿Se llega a la diagonal k bajando (línea nueva) o yendo a la derecha (línea fuera)?"""
    return k == -d or (k != d and v[k - 1 + o] < v[k + 1 + o])


def myers(a, b):
    """El guion más corto: lista de ('=' | '-' | '+', línea). Y cuántos pasos dio."""
    n, m = len(a), len(b)
    o = n + m + 1                                   # la diagonal k se guarda en la casilla k + o
    v, fotos, pasos, x, y = [0] * (2 * o + 1), [], 0, 0, 0
    for d in range(n + m + 1):
        fotos.append(v[o - d - 1:o + d + 2])        # hasta dónde se llegaba con d - 1 cambios
        for k in range(-d, d + 1, 2):
            x = v[k + 1 + o] if baja(v, k, d, o) else v[k - 1 + o] + 1
            y = x - k
            while x < n and y < m and a[x] == b[y]: # las líneas iguales salen gratis
                x, y, pasos = x + 1, y + 1, pasos + 1
            v[k + o], pasos = x, pasos + 1
            if x >= n and y >= m:
                return vuelve(a, b, fotos), pasos


def vuelve(a, b, fotos):
    """Del final al principio, deshaciendo cada paso con las fotos."""
    x, y, sale = len(a), len(b), []
    for d in range(len(fotos) - 1, -1, -1):
        v, k = fotos[d], x - y
        antes = k + 1 if baja(v, k, d, d + 1) else k - 1
        px = v[antes + d + 1]
        py = px - antes
        while x > px and y > py and x > 0 and y > 0:
            x, y = x - 1, y - 1
            sale.append(("=", a[x]))
        if d > 0:
            sale.append(("+", b[py]) if x == px else ("-", a[px]))
            x, y = px, py
    return sale[::-1]
# @fin


# @parte diff
def trozos(guion, contexto):
    """Parte el guion en trozos con cambios: (línea vieja, cuántas, línea nueva, cuántas, renglones)."""
    cambios = [i for i, (que, _) in enumerate(guion) if que != "="]
    grupos = []
    for i in cambios:                               # dos cambios cercanos comparten trozo
        if grupos and i - grupos[-1][1] <= 2 * contexto + 1:
            grupos[-1][1] = i
        else:
            grupos.append([i, i])
    sale = []
    for primero, ultimo in grupos:
        desde, hasta = max(0, primero - contexto), min(len(guion), ultimo + contexto + 1)
        antes, dentro = guion[:desde], guion[desde:hasta]
        cuenta = lambda ys, fuera: sum(que != fuera for que, _ in ys)
        va, na, vb, nb = cuenta(antes, "+"), cuenta(dentro, "+"), cuenta(antes, "-"), cuenta(dentro, "-")
        sale.append((va + (na > 0), na, vb + (nb > 0), nb, [(" " if que == "=" else que) + linea for que, linea in dentro]))
    return sale


def escribe_diff(ts):
    sale = ["--- viejo", "+++ nuevo"]
    for va, na, vb, nb, renglones in ts:
        sale += [f"@@ -{va},{na} +{vb},{nb} @@", *renglones]
    return "\n".join(sale) if ts else "sin cambios"
# @fin


# @parte palabras
def palabras(vieja, nueva):
    marcas = {"=": ("", ""), "-": ("[-", "-]"), "+": ("{+", "+}")}
    grupos = []
    for que, palabra in myers(vieja.split(), nueva.split())[0]:
        if grupos and grupos[-1][0] == que:         # palabras seguidas del mismo tipo, juntas
            grupos[-1][1].append(palabra)
        else:
            grupos.append((que, [palabra]))
    return " ".join(marcas[que][0] + " ".join(ps) + marcas[que][1] for que, ps in grupos)
# @fin


# @parte aplica
def lee_parche(lineas):
    ts = []
    for linea in lineas:
        if linea.startswith("@@"):
            _, viejo, nuevo, _ = linea.split(" ", 3)
            ts.append((*map(int, viejo[1:].split(",")), *map(int, nuevo[1:].split(",")), []))
        elif ts:                                    # las dos primeras líneas son los nombres
            ts[-1][4].append(linea)
    return ts


def al_reves(ts):
    cambia = {" ": " ", "-": "+", "+": "-"}
    return [(vb, nb, va, na, [cambia[r[0]] + r[1:] for r in rs]) for va, na, vb, nb, rs in ts]


def aplica(lineas, ts):
    """Devuelve las líneas nuevas y los avisos. Si un trozo no encaja, None y el motivo."""
    sale, usadas, movido, avisos = [], 0, 0, []
    for numero, (va, na, _, _, renglones) in enumerate(ts, 1):
        busca = [r[1:] for r in renglones if r[0] != "+"]
        espera = va - (na > 0) + movido
        lejos = sorted(range(usadas, len(lineas) - na + 1), key=lambda p: (abs(p - espera), p))
        donde = next((p for p in lejos if lineas[p:p + na] == busca), None)
        if donde is None:
            return None, [f"el trozo {numero} no encaja"]
        if donde != espera:
            avisos.append(f"trozo {numero} movido {donde - espera}")
            movido += donde - espera
        sale += lineas[usadas:donde] + [r[1:] for r in renglones if r[0] != "-"]
        usadas = donde + na
    return sale + lineas[usadas:], avisos
# @fin


# @parte azar
def azar(s, n):
    def dado(tope):
        nonlocal s
        s = s * 48271 % 2147483647
        return s % tope

    for vez in range(n):
        a, b = ([str(dado(3)) for _ in range(dado(12))] for _ in range(2))
        guion, _ = myers(a, b)
        ts = lee_parche(escribe_diff(trozos(guion, vez % 4)).split("\n"))
        bien = {
            "minimo": sum(que != "=" for que, _ in guion) == len(a) + len(b) - 2 * len(comun(a, b)),
            "aplica": aplica(a, ts) == (b, []),
            "deshace": aplica(b, al_reves(ts)) == (a, []),
        }
        for que, vale in bien.items():
            if not vale:
                return f"falla {que}: {' '.join(a)} | {' '.join(b)}"
    return "bien"
# @fin


# @parte compara
def textos(s, n, c):
    a = []
    for _ in range(n):
        s = s * 48271 % 2147483647
        a.append(f"linea {s % 1000}")
    b = a[:]
    for i in range(c):
        s = s * 48271 % 2147483647
        b[s % n] = f"cambio {i}"
    return a, b


def compara(s, n, c, tiempos=False):
    a, b = textos(s, n, c)
    t0 = time.perf_counter()
    tabla(a, b)
    t1 = time.perf_counter()
    guion, pasos = myers(a, b)
    t2 = time.perf_counter()
    sale = f"tabla {n * n} casillas, myers {pasos} pasos, {sum(que != '=' for que, _ in guion)} cambios"
    return sale + (f"\ntabla {(t1 - t0) * 1000:.1f} ms, myers {(t2 - t1) * 1000:.1f} ms" if tiempos else "")
# @fin


def lee(archivo):
    with open(archivo, encoding="utf-8") as f:
        return f.read().splitlines()


def escribe(archivo, lineas):
    with open(archivo, "w", encoding="utf-8", newline="\n") as f:
        f.writelines(linea + "\n" for linea in lineas)


viejo, nuevo = [], []


def orden_comun():
    c = comun(viejo, nuevo)
    return "\n".join([str(len(c)), *c])


def orden_myers():
    guion, _ = myers(viejo, nuevo)
    return f"{sum(que != '=' for que, _ in guion)} cambios\n{''.join(que for que, _ in guion)}".strip()


def orden_crea(a, b, parche):
    ts = trozos(myers(lee(a), lee(b))[0], 3)
    escribe(parche, escribe_diff(ts).split("\n"))
    return f"trozos: {len(ts)}"


def orden_aplica(archivo, parche, destino, gira=lambda ts: ts):
    ts = gira(lee_parche(lee(parche)))
    sale, avisos = aplica(lee(archivo), ts)
    if sale is not None:
        escribe(destino, sale)
        avisos = [f"trozos aplicados: {len(ts)}", *avisos]
    return "\n".join(avisos)


def orden_limpia():
    viejo.clear()
    nuevo.clear()


ORDENES = {
    "viejo": lambda *xs: viejo.append(" ".join(xs)),
    "nuevo": lambda *xs: nuevo.append(" ".join(xs)),
    "limpia": orden_limpia,
    "comun": orden_comun,
    "myers": orden_myers,
    "diff": lambda c: escribe_diff(trozos(myers(viejo, nuevo)[0], int(c))),
    "palabras": lambda *xs: palabras(*" ".join(xs).split("|")),
    "crea": orden_crea,
    "aplica": orden_aplica,
    "deshace": lambda *xs: orden_aplica(*xs, al_reves),
    "iguales": lambda a, b: "si" if lee(a) == lee(b) else "no",
    "compara": lambda s, n, c: compara(int(s), int(n), int(c)),
    "mide": lambda s, n, c: compara(int(s), int(n), int(c), True),
    "azar": lambda s, n: azar(int(s), int(n)),
}
sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](*partes[1:])
        if sale:
            print(sale)
