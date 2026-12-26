# @mostrar
def cercanos(puntos, k):
    def lejos(p):
        return p[0] ** 2 + p[1] ** 2            # sin raíz: el orden es el mismo
    ps, desde, hasta = puntos[:], 0, len(puntos) - 1
    while desde < hasta:
        pivote, corte = lejos(ps[hasta]), desde
        for i in range(desde, hasta):           # los más cercanos que el pivote, delante
            if lejos(ps[i]) < pivote:
                ps[i], ps[corte] = ps[corte], ps[i]
                corte += 1
        ps[corte], ps[hasta] = ps[hasta], ps[corte]
        if corte == k:
            break                               # delante quedan justo k
        if corte < k:
            desde = corte + 1
        else:
            hasta = corte - 1
    return ps[:k]
# @fin

print(*[f"{x},{y}" for x, y in sorted(cercanos([(3, 3), (5, -1), (-2, 4), (1, 1), (0, -3)], 2))])
