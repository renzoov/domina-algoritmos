# @mostrar
def por_vector(m, v):                           # solo n x n pasos
    return [sum(a * x for a, x in zip(fila, v)) for fila in m]


def parece_bien(a, b, c, pruebas=20, semilla=2026):     # ¿a x b = c?
    for _ in range(pruebas):
        r = []
        for _ in c:
            semilla = semilla * 48271 % 2147483647
            r.append(semilla // 1000 % 2)       # un 0 o un 1 al azar
        if por_vector(a, por_vector(b, r)) != por_vector(c, r):
            return False                        # seguro que está mal
    return True                                 # casi seguro que está bien
# @fin

a, b = [[1, 2, 0], [3, 1, 4], [0, 5, 2]], [[2, 1, 3], [0, 4, 1], [1, 2, 2]]
bien, mal = [[2, 9, 5], [10, 15, 18], [2, 24, 9]], [[2, 9, 5], [10, 15, 18], [2, 24, 8]]
print(*["si" if parece_bien(a, b, c) else "no" for c in (bien, mal)])
