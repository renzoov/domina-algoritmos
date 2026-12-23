# @mostrar
def en_bits(x):                         # en 8 bits
    return format(x & 0xFF, "08b")      # & 0xFF: solo los 8 últimos


def con_signo(byte):                    # de 0 a 255 → de -128 a 127
    return byte - 256 if byte & 0x80 else byte
# @fin

print(en_bits(-5))
print(con_signo(251))
