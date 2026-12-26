# @mostrar
def separar(texto, palabras):
    desde = [None] * (len(texto) + 1)       # desde[i]: dónde empieza la última palabra de los i primeros
    desde[0] = 0                            # no hay nada que separar
    for i in range(1, len(texto) + 1):
        for j in range(i):
            if desde[j] is not None and texto[j:i] in palabras:
                desde[i] = j
                break
    if desde[-1] is None:
        return None
    sale, i = [], len(texto)
    while i > 0:                            # de atrás hacia delante
        sale.append(texto[desde[i]:i])
        i = desde[i]
    return " ".join(reversed(sale))
# @fin

print(separar("panaltos", {"pan", "panal", "al", "altos"}))
