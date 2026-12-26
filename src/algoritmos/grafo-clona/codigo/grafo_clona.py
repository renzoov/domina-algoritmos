# @mostrar
class Nodo:
    def __init__(self, valor):
        self.valor, self.vecinos = valor, []


def clonar(inicio):
    copia = {inicio: Nodo(inicio.valor)}        # original → su copia
    pendientes = [inicio]
    while pendientes:
        n = pendientes.pop()
        for v in n.vecinos:
            if v not in copia:                  # primera vez que se ve
                copia[v] = Nodo(v.valor)
                pendientes.append(v)
            copia[n].vecinos.append(copia[v])   # siempre se une con la copia
    return copia[inicio]
# @fin

nodos = [Nodo(i) for i in (1, 2, 3, 4)]
for a, b in ((0, 1), (0, 3), (1, 0), (1, 2), (2, 1), (2, 3), (3, 0), (3, 2)):
    nodos[a].vecinos.append(nodos[b])
uno = clonar(nodos[0])
for n in nodos:
    n.vecinos.clear()
dos, cuatro = uno.vecinos
print(*[f"{n.valor}:{','.join(str(v.valor) for v in n.vecinos)}" for n in (uno, dos, dos.vecinos[1], cuatro)])
