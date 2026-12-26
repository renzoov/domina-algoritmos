# @mostrar
def son_anagramas(a, b):
    if len(a) != len(b):
        return False
    veces = [0] * 26                        # un contador por letra, de la a a la z
    for i in range(len(a)):
        veces[ord(a[i]) - ord("a")] += 1    # la primera suma
        veces[ord(b[i]) - ord("a")] -= 1    # la segunda resta
    return all(v == 0 for v in veces)       # todo compensado
# @fin

for a, b in [("roma", "amor"), ("masa", "sama"), ("casa", "saca"), ("casa", "cosa")]:
    print("si" if son_anagramas(a, b) else "no")
