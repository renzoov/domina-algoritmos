import sys


# @mostrar
class ListaDinamica:
    def __init__(self):
        self.datos = [None]
        self.capacidad = 1
        self.cantidad = 0

    def agregar(self, valor):
        if self.cantidad == self.capacidad:
            self._mudar(self.capacidad * 2)
        self.datos[self.cantidad] = valor
        self.cantidad += 1

    def quitar(self):
        if self.cantidad == 0:
            raise IndexError("la lista está vacía")
        self.cantidad -= 1
        valor = self.datos[self.cantidad]
        if self.cantidad > 0 and self.cantidad == self.capacidad // 4:
            self._mudar(self.capacidad // 2)
        return valor

    def _mudar(self, capacidad):
        nuevos = [None] * capacidad
        for i in range(self.cantidad):
            nuevos[i] = self.datos[i]
        self.datos = nuevos
        self.capacidad = capacidad
# @fin


# Cada línea trae números para agregar y guiones para quitar el último. Muestra cantidad/capacidad y la lista
for linea in sys.stdin:
    lista = ListaDinamica()
    for campo in linea.split():
        if campo == "-":
            lista.quitar()
        else:
            lista.agregar(int(campo))
    print(f"{lista.cantidad}/{lista.capacidad}:", *lista.datos[:lista.cantidad])
