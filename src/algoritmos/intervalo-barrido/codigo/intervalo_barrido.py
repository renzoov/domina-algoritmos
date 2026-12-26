# @mostrar
def mas_gente(visitas):
    cambios = []
    for entra, sale in visitas:
        cambios.append((entra, 1))
        cambios.append((sale, -1))
    cambios.sort()                      # a la misma hora, primero el -1: salen antes
    dentro = mejor = cuando = 0
    for hora, x in cambios:
        dentro += x
        if dentro > mejor:
            mejor, cuando = dentro, hora
    return mejor, cuando
# @fin

print(*mas_gente([(9, 12), (10, 11), (11, 14), (11, 13), (13, 15)]))
