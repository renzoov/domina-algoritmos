# @mostrar
def unicos(xs):
    escribe = 0                             # hasta aquí, la lista ya está limpia
    for lee in range(len(xs)):              # este mira todos
        if escribe == 0 or xs[lee] != xs[escribe - 1]:
            xs[escribe] = xs[lee]           # nuevo: se queda
            escribe += 1
    return escribe                          # cuántos valen
# @fin

xs = [1, 1, 2, 2, 2, 5]
n = unicos(xs)
print(n)
print(*xs[:n])
