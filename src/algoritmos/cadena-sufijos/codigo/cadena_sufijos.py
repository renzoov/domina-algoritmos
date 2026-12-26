# @mostrar
def arreglo_de_sufijos(t):
    return sorted(range(len(t)), key=lambda i: t[i:])   # posiciones, ordenadas por su sufijo


def buscar(t, sufijos, patron):
    def primero(pasa):                          # búsqueda binaria: el primero que lo cumple
        izq, der = 0, len(sufijos)
        while izq < der:
            m = (izq + der) // 2
            trozo = t[sufijos[m]:sufijos[m] + len(patron)]
            if pasa(trozo):
                der = m
            else:
                izq = m + 1
        return izq

    desde = primero(lambda s: s >= patron)
    hasta = primero(lambda s: s > patron)
    return sorted(sufijos[desde:hasta])         # todos los que empiezan por el patrón están juntos
# @fin

t = "banana"
s = arreglo_de_sufijos(t)
print(*s)
print(*buscar(t, s, "ana"))
