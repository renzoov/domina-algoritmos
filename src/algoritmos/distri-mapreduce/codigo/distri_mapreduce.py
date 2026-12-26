# @mostrar
def mapea(texto):                               # una máquina, un texto
    return [(palabra, 1) for palabra in texto.split()]


def reparte(parejas, maquinas):                 # la misma palabra va siempre a la misma máquina
    cajas = [{} for _ in range(maquinas)]
    for clave, valor in parejas:
        caja = cajas[sum(map(ord, clave)) % maquinas]
        caja.setdefault(clave, []).append(valor)
    return cajas


def reduce(clave, valores):                     # una máquina, una palabra
    return clave, sum(valores)


def cuenta(textos, maquinas):
    parejas = [p for t in textos for p in mapea(t)]
    return [reduce(c, vs) for caja in reparte(parejas, maquinas) for c, vs in caja.items()]
# @fin

for palabra, veces in sorted(cuenta(["sol mar sol", "mar luz", "rio sol mar"], 2)):
    print(palabra, veces)
