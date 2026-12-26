# @mostrar
def gana(apuntes, candidato):                   # cada uno vota solo a quien sabe tanto como él
    votos = sum(apuntes[candidato] >= suyos for suyos in apuntes)
    return votos > len(apuntes) // 2            # más de la mitad


def definitivos(apuntes):                       # los que ya tiene la mayoría
    return sorted(apuntes, reverse=True)[len(apuntes) // 2]
# @fin

apuntes = [5, 5, 4, 3, 3]
print(*["si" if gana(apuntes, c) else "no" for c in (0, 4)])
print(definitivos(apuntes))
