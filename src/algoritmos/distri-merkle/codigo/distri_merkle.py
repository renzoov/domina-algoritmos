# @mostrar
def mezcla(texto):                              # de juguete: en serio se usa SHA-256
    h = 2026
    for letra in texto:
        h = (h * 48271 + ord(letra)) % 2147483647
    return h


def arbol(bloques):
    niveles = [[mezcla(b) for b in bloques]]    # abajo, un hash por bloque
    while len(niveles[-1]) > 1:
        n = niveles[-1]
        niveles.append([mezcla(f"{n[i]},{n[min(i + 1, len(n) - 1)]}") for i in range(0, len(n), 2)])
    return niveles                              # arriba, uno solo: la raíz


def distintos(a, b, nivel, i=0):
    if i >= len(a[nivel]) or a[nivel][i] == b[nivel][i]:
        return []                               # iguales: no hace falta mirar debajo
    if nivel == 0:
        return [i]
    return distintos(a, b, nivel - 1, 2 * i) + distintos(a, b, nivel - 1, 2 * i + 1)
# @fin

a = arbol("pan sal sol mar luz pez rio uva".split())
b = arbol("pan sal sol mar luz pes rio uva".split())
print("si" if a[-1] == b[-1] else "no")
print(*distintos(a, b, len(a) - 1))
