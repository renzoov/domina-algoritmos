# @mostrar
def sin_pareja(xs):
    r = 0
    for x in xs:
        r ^= x          # los iguales se anulan
    return r
# @fin

xs = [4, 7, 9, 7, 4]
print(sin_pareja(xs))
