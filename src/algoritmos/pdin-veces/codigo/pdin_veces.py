# @mostrar
def formas(a, b):
    t = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]     # t[f][c]: c letras de b en f de a
    for f in range(len(a) + 1):
        t[f][0] = 1                         # el texto vacío: tachándolo todo
    for f in range(1, len(a) + 1):
        for c in range(1, len(b) + 1):
            t[f][c] = t[f - 1][c]           # se tacha la última letra de a
            if a[f - 1] == b[c - 1]:
                t[f][c] += t[f - 1][c - 1]  # o se usa
    return t[-1][-1]
# @fin

print(formas("casasa", "casa"))
