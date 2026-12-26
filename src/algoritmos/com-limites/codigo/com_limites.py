from math import log2

# @mostrar
def cabe(n, limite=1e8):
    f = i = 1
    while i < n and f <= limite:   # factorial, parando en cuanto se pasa
        i += 1
        f *= i
    if f <= limite: return "n!"
    if n < 60 and 2 ** n <= limite: return "2^n"
    if n ** 3 <= limite: return "n^3"
    if n ** 2 <= limite: return "n^2"
    if n * log2(n) <= limite: return "n log n"
    return "n" if n <= limite else "log n"
# @fin

for n in [10, 20, 300, 5000, 10**5, 10**7, 10**9]:
    print(n, cabe(n))
