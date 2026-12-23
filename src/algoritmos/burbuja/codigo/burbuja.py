# @mostrar
def ordenar(lista):
    for fin in range(len(lista) - 1, 0, -1):
        cambios = False
        for i in range(fin):
            if lista[i] > lista[i + 1]:
                lista[i], lista[i + 1] = lista[i + 1], lista[i]
                cambios = True
        if not cambios:
            return    # una pasada limpia: ya está
# @fin

lista = [5, 2, 4, 1, 3]
ordenar(lista)
print(*lista)
