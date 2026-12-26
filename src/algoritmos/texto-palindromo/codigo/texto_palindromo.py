# @mostrar
def es_palindromo(frase):
    i, j = 0, len(frase) - 1
    while i < j:
        if not frase[i].isalnum():                      # un espacio o un signo: se salta
            i += 1
        elif not frase[j].isalnum():
            j -= 1
        elif frase[i].lower() != frase[j].lower():      # sin distinguir mayúsculas
            return False
        else:
            i, j = i + 1, j - 1                         # iguales: los dos se acercan
    return True
# @fin

print("si" if es_palindromo("Anita, lava la tina") else "no")
print("si" if es_palindromo("Casa roja") else "no")
