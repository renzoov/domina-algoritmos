# @mostrar
SIGUE = {
    "inicio": {"signo": "signo", "cifra": "numero"},
    "signo": {"cifra": "numero"},
    "numero": {"cifra": "numero"},
}


def tipo(c):
    return "cifra" if c in "0123456789" else "signo" if c in "+-" else "otro"


def acepta(texto):
    estado = "inicio"
    for c in texto:
        estado = SIGUE[estado].get(tipo(c))     # una letra, una flecha
        if estado is None:
            return False                        # no hay flecha: rechazado
    return estado == "numero"                   # ¿acaba en un estado final?
# @fin

for t in ["-42", "4-2", "-"]:
    print("si" if acepta(t) else "no")
