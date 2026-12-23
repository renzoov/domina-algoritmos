# @mostrar
class Ancestros:
    def __init__(self, padres):             # cada padre va antes que sus hijos
        n = len(padres)
        self.prof = [0] * n
        for v in range(1, n):
            self.prof[v] = self.prof[padres[v]] + 1
        self.arr = [[max(p, 0) for p in padres]]    # arr[k][v]: subir 2^k
        for _ in range(n.bit_length()):
            u = self.arr[-1]
            self.arr.append([u[u[v]] for v in range(n)])

    def sube(self, v, k):
        for j, salto in enumerate(self.arr):
            if k >> j & 1:                  # el bit j de k es 1
                v = salto[v]
        return v

    def comun(self, a, b):
        if self.prof[a] < self.prof[b]:
            a, b = b, a
        a = self.sube(a, self.prof[a] - self.prof[b])   # 1. igualar
        if a == b:
            return a
        for salto in reversed(self.arr):    # 2. subir sin llegar a juntarse
            if salto[a] != salto[b]:
                a, b = salto[a], salto[b]
        return self.arr[0][a]               # 3. el padre
# @fin

t = Ancestros([-1, 0, 1, 2, 3, 4, 1, 6, 7])
print(t.comun(5, 8))
print(t.comun(5, 3))
print(t.sube(5, 3))
