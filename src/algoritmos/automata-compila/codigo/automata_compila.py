# @mostrar
def compila(posfija):
    letra, a, b, pila = [], [], [], []          # cada estado: su letra y hasta dos salidas

    def nuevo(c=None):
        letra.append(c); a.append(None); b.append(None)
        return len(letra) - 1

    for c in posfija:
        if c == ".":                            # una detrás de otra
            y, x = pila.pop(), pila.pop()
            a[x[1]] = y[0]
            pila.append((x[0], y[1]))
        elif c == "|":                          # una u otra
            y, x = pila.pop(), pila.pop()
            i, f = nuevo(), nuevo()
            a[i], b[i] = x[0], y[0]
            a[x[1]] = a[y[1]] = f
            pila.append((i, f))
        elif c == "*":                          # cero o más veces
            x = pila.pop()
            i, f = nuevo(), nuevo()
            a[i], b[i] = x[0], f
            a[x[1]] = i                         # la vuelta
            pila.append((i, f))
        else:                                   # una letra
            i, f = nuevo(c), nuevo()
            a[i] = f
            pila.append((i, f))
    return letra, a, b
# @fin

ver = lambda x: "-" if x is None else x
for i, (l, x, y) in enumerate(zip(*compila("ab|*c."))):
    print(i, ver(l), ver(x), ver(y))
