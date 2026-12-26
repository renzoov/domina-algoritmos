# @mostrar
from collections import defaultdict, deque


def escalera(desde, hasta, palabras):
    def moldes(p):                              # masa → *asa, m*sa, ma*a, mas*
        return [p[:i] + "*" + p[i + 1:] for i in range(len(p))]
    grupos = defaultdict(list)
    for p in palabras:
        for m in moldes(p):
            grupos[m].append(p)
    cola, vistas = deque([(desde, 1)]), {desde}
    while cola:
        p, n = cola.popleft()
        if p == hasta:
            return n
        for m in moldes(p):
            for otra in grupos.pop(m, []):      # cada molde se usa una sola vez
                if otra not in vistas:
                    vistas.add(otra)
                    cola.append((otra, n + 1))
    return 0
# @fin

print(escalera("masa", "peso", ["casa", "cosa", "mesa", "pesa", "coso", "peso"]))
