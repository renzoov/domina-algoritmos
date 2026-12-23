# @mostrar
def en_orden(lista):
    return sorted(lista)    # una lista nueva; la tuya no cambia
# @fin

lista = [5, 10, 1, 9]
print(*en_orden(lista))
print(*lista)
