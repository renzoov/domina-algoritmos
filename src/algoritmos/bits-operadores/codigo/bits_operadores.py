# @mostrar
def opera(a, b):
    return [
        a & b,      # y: 1 si los dos son 1
        a | b,      # o: 1 si alguno es 1
        a ^ b,      # o exclusivo: 1 si son distintos
        a << 1,     # un puesto a la izquierda: el doble
        a >> 1,     # un puesto a la derecha: la mitad
    ]
# @fin

print(*opera(12, 10))
