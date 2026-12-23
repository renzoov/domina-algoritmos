# @mostrar
from collections import deque

# Lista: arreglo dinámico
lista = [5, 2, 9]
lista.append(4)
lista.sort()                   # 2 4 5 9

# Pila: una lista, por el final
pila = [1, 2]
cima = pila.pop()              # 2

# Cola: deque, por los dos extremos
cola = deque([1, 2])
primero = cola.popleft()       # 1

# Conjunto: sin repetidos
distintos = len({1, 2, 2, 3})  # 3

# Diccionario: de llave a valor
mapa = {}
for palabra in ["sol", "mar", "sol"]:
    mapa[palabra] = mapa.get(palabra, 0) + 1
veces = mapa["sol"]            # 2
# @fin

print(*lista)
print(cima)
print(primero)
print(distintos)
print(veces)
