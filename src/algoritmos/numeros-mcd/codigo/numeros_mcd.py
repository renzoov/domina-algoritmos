# @mostrar
def mcd(a, b):              # ya hecho: math.gcd
    while b:
        a, b = b, a % b     # el divisor y el resto
    return a


def mcm(a, b):              # ya hecho: math.lcm
    return a // mcd(a, b) * b       # dividir antes, para que no crezca
# @fin

print(mcd(48, 18))
print(mcm(48, 18))
