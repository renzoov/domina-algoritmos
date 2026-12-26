# @mostrar
def bastan(calles, k):
    if not calles:
        return True                             # todas vigiladas
    if k == 0:
        return False
    a, b = calles[0]                            # esta calle pide una punta u otra
    return any(bastan([c for c in calles if x not in c], k - 1) for x in (a, b))
# @fin

calles = [(0, 1), (0, 2), (0, 3), (3, 4), (3, 5), (5, 6)]
print(*["si" if bastan(calles, k) else "no" for k in (2, 3)])
