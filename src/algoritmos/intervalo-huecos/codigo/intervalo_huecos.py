# @mostrar
def huecos(agendas):
    todas = sorted(c for agenda in agendas for c in agenda)     # juntas y en orden
    libres, ocupado = [], todas[0][1]           # hasta qué hora hay alguien ocupado
    for desde, hasta in todas[1:]:
        if desde > ocupado:
            libres.append((ocupado, desde))     # nadie hasta aquí: hueco
        ocupado = max(ocupado, hasta)           # el máximo: puede acabar antes
    return libres
# @fin

r = huecos([[(1, 3), (6, 7)], [(2, 4)], [(2, 5), (9, 12)]])
print(*[f"{a}-{b}" for a, b in r])
