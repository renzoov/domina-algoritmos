# @mostrar
import re

FECHA = re.compile(r"(\d{4})-(\d{2})-(\d{2})", re.ASCII)    # compilada una sola vez


def fechas(texto):
    return [m.group() for m in FECHA.finditer(texto)]


def dar_la_vuelta(texto):
    return FECHA.sub(r"\3/\2/\1", texto)                    # cada paréntesis, por su número
# @fin

t = "del 2026-12-25 al 2027-01-06"
print(*fechas(t))
print(dar_la_vuelta(t))
