# @mostrar
def horas(sucesos):
    reloj, en_viaje, sale = {}, {}, []
    for maquina, que, mensaje in sucesos:
        antes = reloj.get(maquina, 0)
        if que == "recibe":                     # nunca antes de que lo enviaran
            antes = max(antes, en_viaje[mensaje])
        reloj[maquina] = antes + 1
        if que == "envia":
            en_viaje[mensaje] = reloj[maquina]  # la hora viaja con el mensaje
        sale.append(reloj[maquina])
    return sale
# @fin

print(*horas([("A", "algo", ""), ("A", "envia", "m1"), ("B", "algo", ""), ("B", "recibe", "m1"),
              ("C", "algo", ""), ("B", "envia", "m2"), ("C", "recibe", "m2")]))
