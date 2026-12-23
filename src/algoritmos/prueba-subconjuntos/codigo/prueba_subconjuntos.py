# @mostrar
def bolsas(cosas):
    halladas, bolsa = [], []

    def decidir(k):
        if k == len(cosas):                         # todo decidido
            halladas.append("+".join(bolsa) or "nada")
            return
        bolsa.append(cosas[k])                      # sí lo llevo
        decidir(k + 1)
        bolsa.pop()                                 # deshacer
        decidir(k + 1)                              # no lo llevo

    decidir(0)
    return halladas
# @fin

xs = ["pan", "uva", "sal"]
print(*bolsas(xs))
