# @mostrar
def comprime(t, letras):
    dic = {c: i for i, c in enumerate(letras)}
    sale, w = [], ""
    for c in t:
        if w + c in dic:
            w += c                          # se alarga mientras se conozca
        else:
            sale.append(dic[w])
            dic[w + c] = len(dic)           # entrada nueva: lo conocido y una letra más
            w = c
    return sale + [dic[w]] if w else sale


def descomprime(codigos, letras):
    dic = list(letras)
    w = dic[codigos[0]]
    sale = [w]
    for k in codigos[1:]:
        e = dic[k] if k < len(dic) else w + w[0]    # el código que aún se está creando
        sale.append(e)
        dic.append(w + e[0])                # la misma entrada que creó el otro
        w = e
    return "".join(sale)
# @fin

c = comprime("ABABABA", "AB")
print(*c)
print(descomprime(c, "AB"))
