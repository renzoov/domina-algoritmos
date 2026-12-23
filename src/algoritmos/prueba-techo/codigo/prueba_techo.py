# @mostrar
def mochila(cajas, caben):              # [valor, kilos], de más a menos valor por kilo
    mejor = 0

    def techo(k, valor, quedan):        # lo máximo, si se pudieran partir
        for v, kilos in cajas[k:]:
            if kilos > quedan:
                return valor + v * quedan / kilos
            valor += v
            quedan -= kilos
        return valor

    def probar(k, valor, quedan):
        nonlocal mejor
        mejor = max(mejor, valor)
        if techo(k, valor, quedan) <= mejor:
            return                      # ni con suerte mejora: se corta
        v, kilos = cajas[k]
        if kilos <= quedan:
            probar(k + 1, valor + v, quedan - kilos)    # con la caja
        probar(k + 1, valor, quedan)                    # sin la caja

    probar(0, 0, caben)
    return mejor
# @fin

cs = [[40, 2], [60, 4], [50, 5], [18, 6]]
print(mochila(cs, 10))
