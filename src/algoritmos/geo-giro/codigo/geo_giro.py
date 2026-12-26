# @mostrar
def giro(a, b, c):
    cruz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    if cruz > 0:
        return "izquierda"
    return "derecha" if cruz < 0 else "recto"
# @fin

print(giro((0, 0), (4, 1), (5, 4)), giro((0, 0), (4, 1), (6, 0)), giro((0, 0), (2, 1), (6, 3)))
