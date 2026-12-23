# @mostrar
class ColaIndexada:
    def __init__(self, n):              # tareas de la 0 a la n - 1
        self.m = []                     # montículo de tareas
        self.pos = [-1] * n             # dónde está cada una
        self.pri = [0] * n

    def pon(self, t, p):                # añade, o cambia si ya estaba
        self.pri[t] = p
        if self.pos[t] == -1:
            self.pos[t] = len(self.m)
            self.m.append(t)
        self.sube(self.pos[t])          # solo una de las dos hará algo
        self.baja(self.pos[t])

    def saca(self):
        t = self.m[0]
        self.cambia(0, len(self.m) - 1)
        self.m.pop()
        self.pos[t] = -1
        self.baja(0)
        return t

    def cambia(self, i, j):             # el único sitio que toca pos
        m = self.m
        m[i], m[j] = m[j], m[i]
        self.pos[m[i]], self.pos[m[j]] = i, j

    def menor(self, i, j):
        return self.pri[self.m[i]] < self.pri[self.m[j]]

    def sube(self, i):
        while i > 0 and self.menor(i, (i - 1) // 2):
            self.cambia(i, (i - 1) // 2)
            i = (i - 1) // 2

    def baja(self, i):
        while 2 * i + 1 < len(self.m):
            h = 2 * i + 1
            if h + 1 < len(self.m) and self.menor(h + 1, h):
                h += 1
            if not self.menor(h, i):
                return
            self.cambia(i, h)
            i = h
# @fin

q = ColaIndexada(3)
q.pon(0, 50)
q.pon(1, 20)
q.pon(2, 30)
q.pon(0, 10)
print(q.saca())
print(q.saca())
print(q.saca())
