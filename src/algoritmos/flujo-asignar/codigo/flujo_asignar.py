# @mostrar
def asigna(costo):
    n = len(costo)
    dueno = [-1] * n
    for nueva in range(n):                      # llega una persona
        sube = costo[nueva][:]                  # lo que sube el total si se ocupa cada tarea
        viene = [-1] * n
        cambia = True
        while cambia:                           # Bellman-Ford
            cambia = False
            for t in range(n):
                if dueno[t] == -1:
                    continue
                p = dueno[t]                    # ¿y si p deja la t y pasa a la u?
                for u in range(n):
                    total = sube[t] - costo[p][t] + costo[p][u]
                    if total < sube[u]:
                        sube[u], viene[u], cambia = total, t, True
        t = min((u for u in range(n) if dueno[u] == -1), key=lambda u: sube[u])
        while viene[t] != -1:                   # se hacen los cambios, de atrás adelante
            dueno[t] = dueno[viene[t]]
            t = viene[t]
        dueno[t] = nueva
    return dueno
# @fin

g = [[1, 2, 6], [2, 6, 7], [5, 4, 6]]
print(*asigna(g))
