# @mostrar
def pasos(n):                               # el texto son n letras a, sin ninguna b
    cuenta = 0

    def grupo(i):                           # un a+ que empieza en i
        nonlocal cuenta
        for fin in range(n, i, -1):         # primero, todo lo que pueda; después, una menos
            cuenta += 1
            grupo(fin)                      # otra vuelta del + de fuera; la b nunca aparece

    grupo(0)
    return cuenta
# @fin

for n in [5, 10, 20]:
    print(pasos(n))
