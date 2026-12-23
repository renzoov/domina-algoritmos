# @mostrar
edades = {"ana": 31, "beto": 25}
edades["caro"] = 40                 # agregar o cambiar
ana = edades["ana"]                 # 31
falta = edades.get("zoe", 0)        # 0: no está
if "beto" in edades:                # preguntar
    del edades["beto"]              # quitar
cuantos = len(edades)               # 2
suma = 0
for nombre, edad in edades.items(): # recorrer
    suma += edad                    # 71
# @fin

print(ana)
print(falta)
print(cuantos)
print(suma)
