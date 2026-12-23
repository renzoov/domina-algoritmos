# @mostrar
def colorea(red, orden):
    color = [0] * len(red)                      # 0: todavía sin color
    for x in orden:
        usados = {color[v] for v in red[x]}     # los de sus vecinos
        k = 1
        while k in usados:
            k += 1
        color[x] = k                            # el primero que esté libre
    return color
# @fin

g = [[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]]
p = [0, 2, 3, 1, 4]
q = [1, 3, 4, 0, 2]
print(*colorea(g, p))
print(*colorea(g, q))
