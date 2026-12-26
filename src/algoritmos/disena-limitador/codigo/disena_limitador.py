# @mostrar
class Limitador:
    def __init__(self, caben, por_segundo):
        self.caben, self.por_segundo = caben, por_segundo
        self.cubos = {}                         # quién -> [fichas, última vez]

    def deja_pasar(self, quien, ahora):
        fichas, antes = self.cubos.get(quien, (self.caben, ahora))
        fichas = min(self.caben, fichas + (ahora - antes) * self.por_segundo)   # las que han caído desde entonces
        pasa = fichas >= 1
        self.cubos[quien] = (fichas - pasa, ahora)      # pasar gasta una
        return pasa
# @fin

l = Limitador(3, 1)
print(*["si" if l.deja_pasar("ana", t) else "no" for t in (0, 0, 0, 0, 1, 1, 5)])
