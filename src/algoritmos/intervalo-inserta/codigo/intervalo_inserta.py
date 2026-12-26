# @mostrar
def inserta(ratos, nuevo):
    desde, hasta = nuevo
    i, n, sale = 0, len(ratos), []
    while i < n and ratos[i][1] < desde:        # acaban antes: iguales
        sale.append(ratos[i])
        i += 1
    while i < n and ratos[i][0] <= hasta:       # se tocan: se pegan al nuevo
        desde = min(desde, ratos[i][0])
        hasta = max(hasta, ratos[i][1])
        i += 1
    sale.append((desde, hasta))
    return sale + ratos[i:]                     # empiezan después: iguales
# @fin

r = inserta([(1, 2), (3, 5), (6, 7), (8, 10), (12, 16)], (4, 8))
print(*[f"{a}-{b}" for a, b in r])
