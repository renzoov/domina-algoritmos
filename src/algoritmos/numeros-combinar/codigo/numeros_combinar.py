# @mostrar
M = 1_000_000_007


class Combinaciones:
    def __init__(self, n):
        self.fact = [1] * (n + 1)
        for i in range(1, n + 1):
            self.fact[i] = self.fact[i - 1] * i % M
        self.inv = [1] * (n + 1)
        self.inv[n] = pow(self.fact[n], M - 2, M)       # un solo inverso con potencia
        for i in range(n, 0, -1):
            self.inv[i - 1] = self.inv[i] * i % M       # los demás, hacia atrás

    def cuantas(self, n, k):
        if k < 0 or k > n:
            return 0
        return self.fact[n] * self.inv[k] % M * self.inv[n - k] % M
# @fin

tabla = Combinaciones(1000)
print(tabla.cuantas(5, 2))
print(tabla.cuantas(1000, 500))
