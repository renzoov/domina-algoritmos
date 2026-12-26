# @mostrar
def muestra(flujo, k, semilla=2026):
    elegidos = []
    for vistos, x in enumerate(flujo):              # vistos: los que han pasado antes que x
        if vistos < k:
            elegidos.append(x)                      # los primeros k entran
            continue
        semilla = semilla * 48271 % 2147483647
        j = semilla % (vistos + 1)                  # un puesto entre todos los vistos
        if j < k:
            elegidos[j] = x                         # le ha tocado un sitio
    return elegidos
# @fin

print(*muestra(range(1, 101), 3))
