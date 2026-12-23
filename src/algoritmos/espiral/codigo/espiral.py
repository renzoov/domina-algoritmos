import sys


# @mostrar
def espiral(matriz):
    resultado = []
    arriba, abajo = 0, len(matriz) - 1
    izquierda, derecha = 0, len(matriz[0]) - 1
    while arriba <= abajo and izquierda <= derecha:
        for c in range(izquierda, derecha + 1):
            resultado.append(matriz[arriba][c])
        arriba += 1
        for f in range(arriba, abajo + 1):
            resultado.append(matriz[f][derecha])
        derecha -= 1
        if arriba <= abajo:
            for c in range(derecha, izquierda - 1, -1):
                resultado.append(matriz[abajo][c])
            abajo -= 1
        if izquierda <= derecha:
            for f in range(abajo, arriba - 1, -1):
                resultado.append(matriz[f][izquierda])
            izquierda += 1
    return resultado
# @fin


# Cada línea trae las filas, las columnas y los números de la matriz
for linea in sys.stdin:
    filas, columnas, *numeros = map(int, linea.split())
    print(*espiral([numeros[f * columnas:(f + 1) * columnas] for f in range(filas)]))
