# @mostrar
def dentro(figura, px, py):
    esta = False
    ax, ay = figura[-1]
    for bx, by in figura:                       # cada lado, de a hasta b
        if (ay > py) != (by > py):              # el lado pasa por la altura del punto
            corte = ax + (py - ay) * (bx - ax) / (by - ay)
            if px < corte:
                esta = not esta                 # un cruce a la derecha
        ax, ay = bx, by
    return esta
# @fin

u = [(0, 0), (6, 0), (6, 5), (4, 5), (4, 2), (2, 2), (2, 5), (0, 5)]
print(*["si" if dentro(u, x, y) else "no" for x, y in [(1, 3), (3, 4), (7, 1)]])
