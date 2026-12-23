# @mostrar
def claves(n):
    halladas, clave = [], []

    def probar():
        if len(clave) == n:                         # completa: se apunta
            halladas.append("".join(clave))
            return
        for cifra in "01":
            if cifra == "1" and clave and clave[-1] == "1":
                continue                            # no se permite
            clave.append(cifra)                     # elegir
            probar()                                # seguir
            clave.pop()                             # deshacer

    probar()
    return halladas
# @fin

print(*claves(3))
