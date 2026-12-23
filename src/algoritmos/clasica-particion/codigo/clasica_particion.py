# @mostrar
def mitades(xs):
    total = sum(xs)
    if total % 2:
        return False                                # impar: imposible
    meta = total // 2
    se_puede = [True] + [False] * meta              # al principio, solo la suma 0
    for x in xs:
        for s in range(meta, x - 1, -1):            # de derecha a izquierda
            se_puede[s] = se_puede[s] or se_puede[s - x]
    return se_puede[meta]
# @fin

xs = [7, 5, 4, 2]
ys = [7, 5, 4]
print("si" if mitades(xs) else "no")
print("si" if mitades(ys) else "no")
