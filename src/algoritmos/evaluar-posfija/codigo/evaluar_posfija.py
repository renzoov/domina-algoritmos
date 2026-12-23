# @mostrar
def evaluar(expresion):
    pila = []
    for pieza in expresion.split():
        if pieza not in ("+", "-", "*", "/"):
            pila.append(int(pieza))
            continue
        b = pila.pop()    # el de arriba es el segundo
        a = pila.pop()
        if pieza == "+":
            pila.append(a + b)
        elif pieza == "-":
            pila.append(a - b)
        elif pieza == "*":
            pila.append(a * b)
        else:
            pila.append(a // b)
    return pila.pop()
# @fin

print(evaluar("3 4 2 * +"))
print(evaluar("8 2 - 3 /"))
