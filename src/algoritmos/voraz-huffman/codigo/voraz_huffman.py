# @mostrar
def huffman(veces):
    codigos = [""] * len(veces)
    grupos = [(n, [i]) for i, n in enumerate(veces)]    # cada letra, un grupo
    while len(grupos) > 1:
        grupos.sort()                                   # con un montículo sería más rápido
        (n1, izq), (n2, der), *resto = grupos           # los dos más pequeños
        for i in izq:
            codigos[i] = "0" + codigos[i]
        for i in der:
            codigos[i] = "1" + codigos[i]
        grupos = resto + [(n1 + n2, izq + der)]
    return codigos
# @fin

xs = [45, 13, 12, 16, 9, 5]
print(*huffman(xs))
