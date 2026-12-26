# @mostrar
def salas(reuniones):
    empiezan = sorted(a for a, b in reuniones)
    acaban = sorted(b for a, b in reuniones)    # cada lista por su lado
    hacen_falta = libre = 0
    for hora in empiezan:
        if hora >= acaban[libre]:
            libre += 1                          # una ya ha acabado: se usa su sala
        else:
            hacen_falta += 1                    # todas ocupadas: una más
    return hacen_falta
# @fin

print(salas([(9, 12), (9, 10), (10, 11), (11, 13), (11, 12)]))
