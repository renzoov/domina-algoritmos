# @mostrar
def empareja(sabe, tareas):
    dueno = [-1] * tareas                       # quién hace cada tarea

    def coloca(persona, vistas):
        for t in sabe[persona]:
            if t in vistas:
                continue
            vistas.add(t)
            # libre, o quien la tiene puede cambiarse a otra
            if dueno[t] == -1 or coloca(dueno[t], vistas):
                dueno[t] = persona
                return True
        return False

    for persona in range(len(sabe)):
        coloca(persona, set())
    return dueno
# @fin

g = [[0, 1], [0], [1, 2, 3], [2]]
print(*empareja(g, 4))
