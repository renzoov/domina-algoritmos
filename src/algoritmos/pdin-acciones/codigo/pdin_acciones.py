# @mostrar
def ganancia(precios):
    tengo, vendo, libre = float("-inf"), float("-inf"), 0
    for p in precios:
        tengo, vendo, libre = (
            max(tengo, libre - p),          # la tenía, o la compro hoy
            tengo + p,                      # la vendo hoy
            max(libre, vendo),              # sigo sin nada, o descanso tras vender ayer
        )
    return max(vendo, libre)
# @fin

print(ganancia([3, 5, 1, 4, 6, 2, 7]))
