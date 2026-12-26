# @mostrar
def area(figura):
    doble = 0
    ax, ay = figura[-1]
    for bx, by in figura:
        doble += ax * by - ay * bx          # el triángulo con el origen, con su signo
        ax, ay = bx, by
    return abs(doble) / 2
# @fin

print(area([(0, 0), (5, 1), (3, 4), (1, 4)]))
