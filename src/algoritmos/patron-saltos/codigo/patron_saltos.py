# @mostrar
def buscar(texto, patron):
    n, m = len(texto), len(patron)
    salto = {}                                  # cuánto avanzar según la última letra de la ventana
    for i in range(m - 1):
        salto[patron[i]] = m - 1 - i            # si se repite, vale la de más a la derecha
    i = 0
    while i + m <= n:
        j = m - 1
        while j >= 0 and texto[i + j] == patron[j]:
            j -= 1                              # de derecha a izquierda
        if j < 0:
            return i
        i += salto.get(texto[i + m - 1], m)     # si no está en el patrón, se salta entero
    return -1
# @fin

print(buscar("UN GATO Y UN PERRO", "PERRO"))
