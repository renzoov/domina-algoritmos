# @mostrar
def sigue(n):
    return sum(int(c) ** 2 for c in str(n))     # la «flecha» de n


def llega_a_uno(n):
    lento = rapido = n
    while True:
        lento = sigue(lento)
        rapido = sigue(sigue(rapido))
        if lento == rapido:                     # siempre acaban en un ciclo
            return lento == 1                   # el del 1 se señala a sí mismo
# @fin

print(*["si" if llega_a_uno(n) else "no" for n in (19, 4)])
