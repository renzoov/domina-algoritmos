# @mostrar
def ven_el_mar(alturas):
    pila = []                                   # posiciones, de más alto a más bajo
    for i, h in enumerate(alturas):
        while pila and alturas[pila[-1]] <= h:
            pila.pop()                          # el nuevo le tapa la vista para siempre
        pila.append(i)
    return pila
# @fin

print(*ven_el_mar([3, 5, 2, 4, 1]))
