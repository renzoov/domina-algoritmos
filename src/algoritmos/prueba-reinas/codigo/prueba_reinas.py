# @mostrar
def reinas(n):
    columnas = []                       # columnas[f] = dónde está la reina de la fila f

    def libre(c):
        f = len(columnas)
        return all(q != c and abs(q - c) != f - g for g, q in enumerate(columnas))

    def poner():
        if len(columnas) == n:
            return True                 # todas puestas
        for c in range(n):
            if libre(c):
                columnas.append(c)      # elegir
                if poner():             # seguir
                    return True
                columnas.pop()          # deshacer
        return False                    # en esta fila no cabe

    poner()
    return columnas
# @fin

print(*reinas(4))
print(*reinas(8))
