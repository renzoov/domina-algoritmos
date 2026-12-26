# @mostrar
def buscar(texto, patron):
    n, m = len(texto), len(patron)
    donde = []
    for i in range(n - m + 1):                          # cada comienzo posible
        j = 0
        while j < m and texto[i + j] == patron[j]:
            j += 1                                      # otra letra que coincide
        if j == m:                                      # coincidieron todas
            donde.append(i)
    return donde
# @fin

print(*buscar("banana", "ana"))
