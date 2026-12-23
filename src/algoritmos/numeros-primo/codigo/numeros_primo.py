# @mostrar
def es_primo(n):
    if n < 4:
        return n > 1                # 2 y 3 sí; 0 y 1 no
    if n % 2 == 0:
        return False                # el único par primo es el 2
    d = 3
    while d * d <= n:               # hasta la raíz, solo impares
        if n % d == 0:
            return False
        d += 2
    return True
# @fin

print("si" if es_primo(97) else "no")
print("si" if es_primo(91) else "no")
print("si" if es_primo(1) else "no")
