# @mostrar
def potencia(base, exp, p):                     # base^exp, y el resto entre p
    sale = 1
    while exp:
        if exp % 2:
            sale = sale * base % p
        base, exp = base * base % p, exp // 2
    return sale


p, g = 23, 5                                    # públicos: los conoce todo el mundo
secreto_ana, secreto_luis = 6, 15               # no salen nunca de casa
envia_ana = potencia(g, secreto_ana, p)         # esto sí se ve pasar
envia_luis = potencia(g, secreto_luis, p)
clave_ana = potencia(envia_luis, secreto_ana, p)
clave_luis = potencia(envia_ana, secreto_luis, p)
# @fin

print(envia_ana, envia_luis)
print(clave_ana, clave_luis)
