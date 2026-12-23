# @mostrar
def ordenar(gente):
    # Una tupla compara su primer valor y, si empata, el segundo
    return sorted(gente, key=lambda p: (p[1], -p[2]))
# @fin

gente = [("Eva", "Lima", 30), ("Leo", "Cusco", 25), ("Ana", "Lima", 41), ("Sol", "Cusco", 38)]
print(*[p[0] for p in ordenar(gente)])
