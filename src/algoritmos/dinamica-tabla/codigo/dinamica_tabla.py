# @mostrar
def con_tabla(n):                       # para n de 1 en adelante
    tabla = [0, 1]
    for i in range(2, n + 1):
        tabla.append(tabla[i - 1] + tabla[i - 2])
    return tabla[n]


def con_dos(n):
    a, b = 0, 1                         # fib(0) y fib(1)
    for _ in range(n):
        a, b = b, a + b                 # avanzan una casilla
    return a
# @fin

print(con_tabla(50))
print(con_dos(50))
