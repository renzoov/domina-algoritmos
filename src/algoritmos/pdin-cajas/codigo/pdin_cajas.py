# @mostrar
from bisect import bisect_left


def cajas(medidas):
    orden = sorted(medidas, key=lambda m: (m[0], -m[1]))    # ancho igual: la más alta, antes
    finales = []                            # finales[k]: el menor alto que cierra una fila de k + 1
    for _, alto in orden:
        k = bisect_left(finales, alto)
        finales[k:k + 1] = [alto]           # mejora un final, o alarga
    return len(finales)
# @fin

print(cajas([(5, 4), (6, 4), (6, 7), (2, 3), (4, 8)]))
