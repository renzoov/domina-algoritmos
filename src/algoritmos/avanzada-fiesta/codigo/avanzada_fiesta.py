# @mostrar
def fiesta(hijos, alegria):
    def mira(i):                            # devuelve dos números: si va i, y si no va
        va, no_va = alegria[i], 0
        for h in hijos[i]:
            h_va, h_no_va = mira(h)
            va += h_no_va                   # si va el jefe, este se queda en casa
            no_va += max(h_va, h_no_va)     # si no, lo que más convenga
        return va, no_va

    return max(mira(0))
# @fin

hijos = [[1, 2], [3, 4], [5], [], [], []]
alegria = [3, 9, 4, 2, 3, 8]
print(fiesta(hijos, alegria))
