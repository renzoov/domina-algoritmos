# @mostrar
texto = "año👍"
largo = len(texto)                  # 4: cuenta puntos de código
puntos = [ord(c) for c in texto]
datos = texto.encode("utf-8")       # los bytes
# @fin

print(len(puntos), len(datos))
print(*puntos)
