# @mostrar
BASE, M = 256, 1_000_003                                    # M: un primo


def buscar(texto, patron):
    n, m = len(texto), len(patron)
    if m > n:
        return -1
    huella = ventana = 0
    alta = pow(BASE, m - 1, M)                              # lo que vale la primera letra
    for i in range(m):
        huella = (huella * BASE + ord(patron[i])) % M
        ventana = (ventana * BASE + ord(texto[i])) % M
    for i in range(n - m + 1):
        if ventana == huella and texto[i:i + m] == patron:  # misma huella: se comprueba
            return i
        if i + m < n:                                       # sale una letra y entra otra
            ventana = ((ventana - ord(texto[i]) * alta) * BASE + ord(texto[i + m])) % M
    return -1
# @fin

print(buscar("3141592653", "265"))
