# Planificador de tareas: solución.
import heapq
import sys
from itertools import permutations


# @parte tareas
class Plan:
    def __init__(self):
        self.horas, self.antes = {}, {}                     # tarea -> horas, tarea -> las que van antes

    def tarea(self, nombre, horas, *antes):
        self.horas[nombre] = int(horas)
        self.antes[nombre] = list(dict.fromkeys(antes))     # sin repetir

    def falta(self):
        return sorted({a for xs in self.antes.values() for a in xs if a not in self.horas})

    def despues(self):
        """Lo mismo al revés: a quién desbloquea cada una."""
        sale = {t: [] for t in self.horas}
        for t, xs in self.antes.items():
            for a in xs:
                sale[a].append(t)
        return sale
# @fin


# @parte orden
def orden(plan):
    """Kahn, con un montículo para que los empates salgan por orden alfabético."""
    faltan = {t: len(xs) for t, xs in plan.antes.items()}
    despues, listas, sale = plan.despues(), [t for t in faltan if faltan[t] == 0], []
    heapq.heapify(listas)
    while listas:
        t = heapq.heappop(listas)
        sale.append(t)
        for s in despues[t]:
            faltan[s] -= 1
            if faltan[s] == 0:
                heapq.heappush(listas, s)
    return sale                                             # si faltan tareas, hay un círculo


def tandas(plan):
    numero = {}
    for t in orden(plan):
        numero[t] = 1 + max((numero[a] for a in plan.antes[t]), default=0)
    sale = {}
    for t in sorted(numero):
        sale.setdefault(numero[t], []).append(t)
    return [sale[k] for k in sorted(sale)]
# @fin


# @parte circulo
def circulo(plan):
    """Un círculo, empezando por su primera tarea en orden alfabético, o nada."""
    atascadas = set(plan.horas) - set(orden(plan))
    if not atascadas:
        return []
    t, camino = min(atascadas), []
    while t not in camino:                                  # una atascada siempre espera a otra atascada
        camino.append(t)
        t = min(a for a in plan.antes[t] if a in atascadas)
    giro = camino[camino.index(t):]
    k = giro.index(min(giro))
    return giro[k:] + giro[:k]
# @fin


# @parte critica
def tiempos(plan):
    """Lo antes que puede empezar cada una, lo más tarde que debe, y el total."""
    pasos, despues = orden(plan), plan.despues()
    pronto, tarde = {}, {}
    for t in pasos:
        pronto[t] = max((pronto[a] + plan.horas[a] for a in plan.antes[t]), default=0)
    total = max((pronto[t] + plan.horas[t] for t in pasos), default=0)
    for t in reversed(pasos):
        tarde[t] = min((tarde[s] for s in despues[t]), default=total) - plan.horas[t]
    return pronto, tarde, total


def critica(plan):
    """Una cadena de tareas sin holgura, del principio al final."""
    pronto, tarde, total = tiempos(plan)
    justas = [t for t in orden(plan) if pronto[t] == tarde[t]]
    sale, hora = [], 0
    for t in justas:
        if pronto[t] == hora and (not sale or sale[-1] in plan.antes[t]):
            sale.append(t)
            hora += plan.horas[t]
    return sale, total
# @fin


# @parte reparte
def urgencia(plan):
    """Horas desde que empieza hasta el final del proyecto, por el camino más largo."""
    _, tarde, total = tiempos(plan)
    return {t: total - tarde[t] for t in tarde}


def reparte(plan, personas):
    """Cuando alguien queda libre, coge la tarea lista más urgente. Lista de (inicio, persona, tarea)."""
    urge, despues = urgencia(plan), plan.despues()
    faltan = {t: len(xs) for t, xs in plan.antes.items()}
    listas = [(-urge[t], t) for t in faltan if faltan[t] == 0]
    libres, haciendo, sale, hora = list(range(1, personas + 1)), [], [], 0
    heapq.heapify(listas)
    while listas or haciendo:
        while listas and libres:
            _, t = heapq.heappop(listas)
            quien = heapq.heappop(libres)
            sale.append((hora, quien, t))
            heapq.heappush(haciendo, (hora + plan.horas[t], quien, t))
        hora = haciendo[0][0]                               # salta a la próxima que acaba
        while haciendo and haciendo[0][0] == hora:
            _, quien, t = heapq.heappop(haciendo)
            heapq.heappush(libres, quien)
            for s in despues[t]:
                faltan[s] -= 1
                if faltan[s] == 0:
                    heapq.heappush(listas, (-urge[s], s))
    return sale, hora
# @fin


# @parte huecos
def junta(ratos):
    """Une los que se pisan o se tocan."""
    sale = []
    for a, b in sorted(ratos):
        if sale and a <= sale[-1][1]:
            sale[-1][1] = max(sale[-1][1], b)
        else:
            sale.append([a, b])
    return sale


def huecos(ocupado, desde, hasta):
    sale = []
    for a, b in junta(ocupado):
        if a > desde and desde < hasta:
            sale.append((desde, min(a, hasta)))
        desde = max(desde, b)
    if desde < hasta:
        sale.append((desde, hasta))
    return sale
# @fin


# @parte calendario
def al_reloj(ocupado, hora, acaba=False):
    """De horas de trabajo a horas del calendario: se saltan los ratos ocupados."""
    for a, b in junta(ocupado):
        if hora < a or (acaba and hora == a):               # lo que acaba justo al empezar un rato ocupado, acaba ahí
            break
        hora += b - a
    return hora
# @fin


semilla = 0


def dado(tope):
    global semilla
    semilla = semilla * 48271 % 2147483647
    return semilla % tope


# @parte azar
def prueba_azar(n):
    for vez in range(n):
        plan, cuantas = Plan(), 1 + dado(6)
        for i in range(cuantas):                            # casi siempre se mira atrás; a veces, a cualquiera
            tope = cuantas if dado(8) == 0 else i
            plan.tarea(f"t{i}", 1 + dado(9), *(f"t{dado(tope)}" for _ in range(dado(3)) if tope))
        mal = revisa(plan)
        if mal:
            return f"falla {mal}: " + ", ".join(f"{t} {plan.horas[t]} {plan.antes[t]}" for t in plan.horas)
    return "bien"


def vale(plan, pasos):
    return all(a in pasos[:i] for i, t in enumerate(pasos) for a in plan.antes[t])


def revisa(plan):
    pasos, giro = orden(plan), circulo(plan)
    se_puede = any(vale(plan, p) for p in permutations(plan.horas))     # probando todos los órdenes
    if se_puede != (len(pasos) == len(plan.horas)) or not vale(plan, pasos):
        return "orden"
    if bool(giro) == se_puede or any(giro[(i + 1) % len(giro)] not in plan.antes[t] for i, t in enumerate(giro)):
        return "circulo"
    if not se_puede:
        return ""
    cadena, total = critica(plan)
    if sum(plan.horas[t] for t in cadena) != total or total != reparte(plan, len(plan.horas))[1]:
        return "critica"
    trabajo = sum(plan.horas.values())
    if reparte(plan, 1)[1] != trabajo:
        return "reparte"
    turnos, fin = reparte(plan, 2)
    empieza = {t: h for h, _, t in turnos}
    acaba = {t: empieza[t] + plan.horas[t] for t in empieza}
    juntas = max(sum(empieza[s] <= h < acaba[s] for s in empieza) for h in empieza.values())
    if juntas > 2 or any(acaba[a] > empieza[t] for t in empieza for a in plan.antes[t]) or not max(total, trabajo / 2) <= fin <= trabajo:
        return "reparte"
    ocupado = [(a, a + 1 + dado(5)) for a in (dado(20) for _ in range(dado(5)))]
    libres = [h for h in range(24) if not any(a <= h < b for a, b in ocupado)]
    if [h for a, b in huecos(ocupado, 0, 24) for h in range(a, b)] != libres:
        return "huecos"
    if any(al_reloj(ocupado, i) != h for i, h in enumerate(libres)):
        return "calendario"
    return ""
# @fin


plan, ocupado = Plan(), []


def con_plan(hace):
    """Antes de calcular nada, comprueba que el plan se pueda hacer."""
    def orden_segura(*xs):
        if plan.falta():
            return "falta definir: " + " ".join(plan.falta())
        giro = circulo(plan)
        return f"circulo: {' <- '.join(giro + giro[:1])}" if giro else hace(*xs)
    return orden_segura


def orden_critica():
    cadena, total = critica(plan)
    return f"{total} horas: {' '.join(cadena)}"


def orden_holgura():
    pronto, tarde, _ = tiempos(plan)
    return "\n".join(f"{t} {pronto[t]} {tarde[t]} sobra {tarde[t] - pronto[t]}" for t in orden(plan))


def orden_reparte(personas, reloj=lambda hora, acaba=False: hora):
    turnos, fin = reparte(plan, int(personas))
    return "\n".join([f"{reloj(h)}-{reloj(h + plan.horas[t], True)} persona {q}: {t}" for h, q, t in turnos] + [f"acaba en {reloj(fin, True)}"])


def orden_carga(archivo):
    global plan
    plan = Plan()
    ocupado.clear()
    with open(archivo, encoding="utf-8") as f:
        for linea in f.read().splitlines():
            haz(linea)
    return f"{len(plan.horas)} tareas, {sum(plan.horas.values())} horas"


def orden_azar(s, n):
    global semilla
    semilla = int(s)
    return prueba_azar(int(n))


ORDENES = {
    "carga": orden_carga,
    "tarea": lambda *xs: plan.tarea(*xs),
    "falta": lambda: " ".join(plan.falta()) or "nada",
    "orden": con_plan(lambda: " ".join(orden(plan))),
    "tandas": con_plan(lambda: "\n".join(" ".join(t) for t in tandas(plan))),
    "circulo": con_plan(lambda: "ninguno"),
    "critica": con_plan(orden_critica),
    "holgura": con_plan(orden_holgura),
    "reparte": con_plan(orden_reparte),
    "ocupado": lambda a, b: ocupado.append((int(a), int(b))),
    "huecos": lambda a, b: "\n".join(f"{x}-{y}" for x, y in huecos(ocupado, int(a), int(b))) or "ninguno",
    "calendario": con_plan(lambda p: orden_reparte(p, lambda hora, acaba=False: al_reloj(ocupado, hora, acaba))),
    "azar": orden_azar,
}


def haz(linea):
    partes = linea.split()
    return ORDENES[partes[0]](*partes[1:]) if partes else None


sys.stdin.reconfigure(encoding="utf-8")
sys.stdout.reconfigure(encoding="utf-8")
for linea in sys.stdin.read().splitlines():
    sale = haz(linea)
    if sale:
        print(sale)
