# @mostrar
CODIGO = {"a": "0", "n": "10", "b": "11"}


def escribe(texto):
    return "".join(CODIGO[c] for c in texto)    # sin separadores


def lee(bits):
    raiz = {}                                   # el árbol sale de los códigos
    for letra, codigo in CODIGO.items():
        n = raiz
        for b in codigo[:-1]:
            n = n.setdefault(b, {})
        n[codigo[-1]] = letra                   # la hoja guarda la letra
    sale, n = [], raiz
    for b in bits:
        n = n[b]                                # se baja una rama por bit
        if isinstance(n, str):                  # hoja: una letra, y vuelta a la raíz
            sale.append(n)
            n = raiz
    return "".join(sale)
# @fin

bits = escribe("banana")
print(bits)
print(lee(bits))
