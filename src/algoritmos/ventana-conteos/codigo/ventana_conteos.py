# @mostrar
from collections import Counter


def trozo_con(t, letras):
    debe = Counter(letras)                      # cuántas faltan; negativo: sobran
    faltan = len(letras)
    izq, mejor = 0, ""
    for der, c in enumerate(t):
        if debe[c] > 0:
            faltan -= 1                         # esta hacía falta
        debe[c] -= 1
        while faltan == 0:                      # están todas
            if not mejor or der - izq + 1 < len(mejor):
                mejor = t[izq:der + 1]
            debe[t[izq]] += 1                   # sale la de la izquierda
            if debe[t[izq]] > 0:
                faltan += 1                     # y vuelve a faltar
            izq += 1
    return mejor
# @fin

print(trozo_con("xaybzcab", "abc"))
