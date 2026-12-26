# @mostrar
def dias(temperaturas):
    n = len(temperaturas)
    espera = [0] * n
    for i in range(n - 2, -1, -1):              # de atrás hacia delante
        j = i + 1
        while temperaturas[j] <= temperaturas[i] and espera[j]:
            j += espera[j]                      # salta a uno más cálido que j
        if temperaturas[j] > temperaturas[i]:
            espera[i] = j - i
    return espera
# @fin

print(*dias([20, 18, 19, 23, 21, 24]))
