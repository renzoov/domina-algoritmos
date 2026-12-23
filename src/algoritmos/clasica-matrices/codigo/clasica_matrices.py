# @mostrar
def menos_cuentas(lados):                   # la matriz i mide lados[i] × lados[i + 1]
    n = len(lados) - 1
    d = [[0] * n for _ in range(n)]         # d[i][j]: multiplicar de la i a la j
    for largo in range(2, n + 1):           # primero los tramos cortos
        for i in range(n - largo + 1):
            j = i + largo - 1
            d[i][j] = min(                  # k: dónde va la última multiplicación
                d[i][k] + d[k + 1][j] + lados[i] * lados[k + 1] * lados[j + 1]
                for k in range(i, j)
            )
    return d[0][n - 1]
# @fin

ls = [10, 20, 5, 30, 6]
print(menos_cuentas(ls))
