# @mostrar
lista = [5, 8, 2, 6]
ultimo = lista[-1]      # 6
lista.append(9)         # 5 8 2 6 9
lista.insert(1, 7)      # 5 7 8 2 6 9
lista.pop(0)            # 7 8 2 6 9
tramo = lista[1:4]      # 8 2 6
copia = lista.copy()
copia[0] = 0            # lista no cambia
# @fin
print(ultimo)
print(*tramo)
print(*lista)
print(*copia)
