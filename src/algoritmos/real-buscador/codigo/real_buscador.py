# @mostrar
from collections import Counter
from math import log


def construye(paginas):                         # de cada palabra, en qué páginas está y cuántas veces
    indice = {}
    for p, texto in enumerate(paginas):
        for palabra, veces in Counter(texto.split()).items():
            indice.setdefault(palabra, {})[p] = veces
    return indice


def busca(indice, cuantas, consulta):
    puntos = Counter()
    for palabra in consulta.split():
        donde = indice.get(palabra, {})
        for p, veces in donde.items():          # las palabras raras valen más
            puntos[p] += veces * log(cuantas / len(donde))
    return sorted(puntos, key=lambda p: (-puntos[p], p))
# @fin

paginas = ["el gato duerme y el gato come", "el gato y el perro", "un gato negro", "el perro come"]
print(*busca(construye(paginas), len(paginas), "gato negro"))
