# @mostrar
def tabla_z(t):
    n = len(t)
    z = [0] * n
    z[0] = n
    izq = der = 0                                   # el tramo conocido que llega más lejos: [izq, der)
    for i in range(1, n):
        if i < der:
            z[i] = min(der - i, z[i - izq])         # se copia lo que ya se sabe
        while i + z[i] < n and t[z[i]] == t[i + z[i]]:
            z[i] += 1                               # se compara solo lo nuevo
        if i + z[i] > der:
            izq, der = i, i + z[i]
    return z
# @fin

print(*tabla_z("ABABCABAB"))
