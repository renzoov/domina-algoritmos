# @mostrar
def redondea(tonos, paso):
    return [(x + paso // 2) // paso * paso for x in tonos]      # al múltiplo más cercano


def mayor_error(a, b):
    return max(abs(x - y) for x, y in zip(a, b))
# @fin

tonos = [98, 101, 97, 103, 180, 184, 181, 186]
nuevos = redondea(tonos, 32)
print(*nuevos)
print(mayor_error(tonos, nuevos))
