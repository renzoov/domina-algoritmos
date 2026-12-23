# @mostrar
texto = "sol,mar,luz"
largo = len(texto)                       # 11
tramo = texto[4:7]                       # mar
donde = texto.find("mar")                # 4; -1 si no está
grande = texto.upper()                   # SOL,MAR,LUZ
nuevo = texto.replace("mar", "rio")      # sol,rio,luz
partes = texto.split(",")                # sol / mar / luz
unido = "-".join(reversed(partes))       # luz-mar-sol
# @fin

print(largo)
print(tramo)
print(donde)
print(grande)
print(nuevo)
print(unido)
