# @mostrar
def resuelve(texto):
    datos = map(int, texto.split())     # todo de golpe, sin mirar las líneas
    sale = []
    for _ in range(next(datos)):
        n = next(datos)
        xs = [next(datos) for _ in range(n)]
        sale.append(max(xs) - min(xs))
    return "\n".join(map(str, sale))    # se escribe una sola vez
# @fin

# En el concurso: import sys; print(resuelve(sys.stdin.read()))
print(resuelve("2\n3\n4 9 2\n5\n1 1 1 5 1\n"))
