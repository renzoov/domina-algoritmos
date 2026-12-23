# @mostrar
def cambios(a, b):
    t = [[f + c for c in range(len(b) + 1)] for f in range(len(a) + 1)]     # los bordes: todo borrar o añadir
    for f in range(1, len(a) + 1):
        for c in range(1, len(b) + 1):
            if a[f - 1] == b[c - 1]:
                t[f][c] = t[f - 1][c - 1]       # iguales: gratis
            else:
                t[f][c] = 1 + min(
                    t[f - 1][c - 1],            # cambiar una por otra
                    t[f - 1][c],                # borrar la de a
                    t[f][c - 1],                # añadir la de b
                )
    return t[-1][-1]
# @fin

print(cambios("CASA", "CALLE"))
print(cambios("PATO", "GATOS"))
