# @mostrar
def rectangulo(barras):
    pila, mejor = [], 0                             # posiciones, de más baja a más alta
    for i, h in enumerate(barras + [0]):            # el 0 final las saca a todas
        while pila and barras[pila[-1]] >= h:
            alto = barras[pila.pop()]               # esta ya no puede seguir a la derecha
            izq = pila[-1] + 1 if pila else 0       # justo detrás de la más baja anterior
            mejor = max(mejor, alto * (i - izq))
        pila.append(i)
    return mejor
# @fin

print(rectangulo([2, 4, 5, 3, 1, 4]))
