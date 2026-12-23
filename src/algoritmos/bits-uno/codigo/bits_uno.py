# @mostrar
def un_bit(x, p):
    return [
        x >> p & 1,         # consultar: 0 o 1
        x | 1 << p,         # encender
        x & ~(1 << p),      # apagar
        x ^ 1 << p,         # cambiar
    ]
# @fin

print(*un_bit(42, 3))
print(*un_bit(42, 2))
