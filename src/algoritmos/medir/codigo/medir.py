from time import perf_counter


# @mostrar
def medir(tarea, veces):
    mejor = float("inf")
    for _ in range(veces):
        inicio = perf_counter()
        tarea()
        mejor = min(mejor, perf_counter() - inicio)
    return mejor * 1000
# @fin


tiempo = medir(lambda: sum(range(100_000)), 5)
print("medido" if 0 <= tiempo < 10_000 else "error")
