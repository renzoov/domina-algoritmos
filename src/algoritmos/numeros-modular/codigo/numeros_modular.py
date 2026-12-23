# @mostrar
def resta(a, b, m):
    return (a - b) % m          # en Python, el resto nunca sale negativo


def inverso(a, m):              # ya hecho: pow(a, -1, m)
    r, r2 = m, a % m            # los restos de Euclides
    t, t2 = 0, 1                # cuántas veces a hay en cada resto
    while r2:
        q = r // r2
        r, r2 = r2, r - q * r2
        t, t2 = t2, t - q * t2
    return t % m                # solo si el último resto, r, es 1
# @fin

print(resta(3, 8, 12))
print(inverso(3, 11))
