# @mostrar
PAREJA = {")": "(", "]": "[", "}": "{"}


def equilibrado(texto):
    pila = []
    for c in texto:
        if c in "([{":
            pila.append(c)
        elif c in PAREJA:
            if not pila or pila.pop() != PAREJA[c]:
                return False
    return len(pila) == 0
# @fin

for texto in ["{[()]}", "([)]", "(()", "f(a[0])"]:
    print("si" if equilibrado(texto) else "no")
