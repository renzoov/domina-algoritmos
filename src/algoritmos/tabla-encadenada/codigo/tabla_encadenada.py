# @mostrar
class Tabla:
    def __init__(self, casillas):
        self.listas = [[] for _ in range(casillas)]

    def lista_de(self, llave):
        return self.listas[llave % len(self.listas)]

    def poner(self, llave, valor):
        for par in self.lista_de(llave):
            if par[0] == llave:
                par[1] = valor      # ya estaba: cambia el valor
                return
        self.lista_de(llave).append([llave, valor])

    def buscar(self, llave):
        for k, valor in self.lista_de(llave):
            if k == llave:
                return valor
        return None

    def borrar(self, llave):
        lista = self.lista_de(llave)
        for i, (k, _) in enumerate(lista):
            if k == llave:
                del lista[i]
                return
# @fin

tabla = Tabla(5)
tabla.poner(12, "sol")
tabla.poner(22, "mar")
tabla.poner(7, "luz")
print(tabla.buscar(22))
tabla.borrar(22)
print(tabla.buscar(7))
tabla.poner(7, "pez")
print(tabla.buscar(7))
