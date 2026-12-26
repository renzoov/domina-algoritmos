# @mostrar
def un_cambio(a, b):
    if len(a) > len(b):
        a, b = b, a                             # a es la corta, o miden igual
    if len(b) - len(a) > 1:
        return False
    for i in range(len(a)):
        if a[i] != b[i]:                        # la primera diferencia
            if len(a) == len(b):
                return a[i + 1:] == b[i + 1:]   # se cambia la letra
            return a[i:] == b[i + 1:]           # sobra una en la larga
    return True                                 # iguales, o sobra la última
# @fin

for a, b in [("casa", "caza"), ("sol", "sola"), ("gato", "pata"), ("luz", "luz")]:
    print("si" if un_cambio(a, b) else "no")
