# @mostrar
def vuelta(red):
    ruta = [0]

    def sigue():
        x = ruta[-1]
        if len(ruta) == len(red):
            return 0 in red[x]              # ¿se puede volver al principio?
        for v in red[x]:
            if v not in ruta:
                ruta.append(v)              # se prueba
                if sigue():
                    return True
                ruta.pop()                  # no era por ahí: se deshace
        return False

    return ruta if sigue() else []
# @fin

g = [[1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 2, 4, 5], [2, 3, 5], [3, 4]]
print(*vuelta(g))
