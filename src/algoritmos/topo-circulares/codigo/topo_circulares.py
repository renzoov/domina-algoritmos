# @mostrar
def ciclo(red):
    en_marcha, terminados = [], set()   # en_marcha es el camino actual

    def baja(nodo):
        en_marcha.append(nodo)
        for v in red[nodo]:
            if v in en_marcha:          # el ciclo: desde v hasta aquí
                return en_marcha[en_marcha.index(v):]
            if v not in terminados and (c := baja(v)):
                return c
        terminados.add(en_marcha.pop())
        return []

    for n in range(len(red)):
        if n not in terminados and (c := baja(n)):
            return c
    return []                           # no hay ninguno
# @fin

g = [[2], [2, 3], [4], [2], [3, 5], []]
print(*ciclo(g))
