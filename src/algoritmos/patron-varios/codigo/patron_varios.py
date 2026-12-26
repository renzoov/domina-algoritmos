# @mostrar
from collections import deque


def buscar(texto, palabras):
    hijos, atras, acaban = [{}], [0], [[]]              # el nodo 0 es la raíz
    for p in palabras:                                  # 1. un trie con todas
        n = 0
        for c in p:
            if c not in hijos[n]:
                hijos[n][c] = len(hijos)
                hijos.append({}); atras.append(0); acaban.append([])
            n = hijos[n][c]
        acaban[n].append(p)
    cola = deque(hijos[0].values())                     # 2. los enlaces, por niveles
    while cola:
        n = cola.popleft()
        for c, h in hijos[n].items():
            f = atras[n]
            while f and c not in hijos[f]:
                f = atras[f]
            atras[h] = hijos[f].get(c, 0)
            acaban[h] += acaban[atras[h]]               # también acaban las de su enlace
            cola.append(h)
    n, sale = 0, []
    for i, c in enumerate(texto):                       # 3. una sola pasada por el texto
        while n and c not in hijos[n]:
            n = atras[n]                                # no sigue: al final más largo que sirva
        n = hijos[n].get(c, 0)
        sale += [f"{p} en {i - len(p) + 1}" for p in acaban[n]]
    return sale
# @fin

print("\n".join(buscar("celar", ["el", "la", "cela", "lar"])))
