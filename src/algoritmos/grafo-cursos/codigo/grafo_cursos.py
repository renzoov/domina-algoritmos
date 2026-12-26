# @mostrar
def necesarios(n, requisitos):
    abre = [[] for _ in range(n)]               # qué cursos abre cada uno
    faltan = [0] * n
    for antes, despues in requisitos:
        abre[antes].append(despues)
        faltan[despues] += 1
    previos = [set() for _ in range(n)]         # todo lo que hace falta para cada uno
    listos = [c for c in range(n) if faltan[c] == 0]
    for c in listos:                            # la lista crece mientras se recorre
        for d in abre[c]:
            previos[d] |= previos[c] | {c}      # hereda lo de c, y el propio c
            faltan[d] -= 1
            if faltan[d] == 0:
                listos.append(d)
    return previos if len(listos) == n else None    # None: se piden en círculo
# @fin

p = necesarios(5, [(0, 1), (1, 3), (0, 2), (3, 4)])
print(*["si" if a in p[b] else "no" for a, b in ((0, 4), (2, 4))])
