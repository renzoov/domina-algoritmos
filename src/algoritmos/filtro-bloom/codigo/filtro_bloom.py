# @mostrar
class FiltroBloom:
    def __init__(self, m):
        self.bits = [False] * m

    def casillas(self, s):
        for k in (31, 37, 41):          # tres funciones hash
            h = 0
            for letra in s:
                h = (h * k + ord(letra)) % 1_000_003
            yield h % len(self.bits)

    def agrega(self, s):
        for i in self.casillas(s):
            self.bits[i] = True

    def quiza(self, s):                 # False es seguro; True, solo quizá
        return all(self.bits[i] for i in self.casillas(s))
# @fin

f = FiltroBloom(16)
f.agrega("sol")
f.agrega("mar")
print("si" if f.quiza("sol") else "no")
print("si" if f.quiza("luz") else "no")
print("si" if f.quiza("rio") else "no")
