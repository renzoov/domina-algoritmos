# @mostrar
from collections import Counter


def turnos(tareas, descanso):
    veces = Counter(tareas).values()
    mas = max(veces)
    empatadas = sum(v == mas for v in veces)            # cuántas se repiten tanto como la que más
    marco = (mas - 1) * (descanso + 1) + empatadas      # bloques enteros, y el último
    return max(marco, len(tareas))                      # si sobran tareas, no hay pausas
# @fin

print(turnos("AAABBC", 2), turnos("AAABBBCDE", 2))
