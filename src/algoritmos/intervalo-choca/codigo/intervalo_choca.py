# @mostrar
def primer_choque(citas):
    orden = sorted(citas)                       # por la hora de empezar
    for a, b in zip(orden, orden[1:]):          # basta con las vecinas
        if b[0] < a[1]:                         # empieza antes de que acabe la otra
            return a, b
    return None
# @fin

r = primer_choque([(9, 10), (13, 15), (10, 12), (14, 16), (17, 18)])
print(*[f"{a}-{b}" for a, b in r] if r else ["ninguna"])
