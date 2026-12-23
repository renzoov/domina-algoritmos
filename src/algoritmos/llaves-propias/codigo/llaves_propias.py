# @mostrar
from dataclasses import dataclass


@dataclass(frozen=True)    # crea la igualdad y el hash
class Punto:
    x: int
    y: int
# @fin

tesoros = {Punto(2, 3): "vacio", Punto(5, 1): "mapa"}
tesoros[Punto(2, 3)] = "cofre"
print(tesoros[Punto(2, 3)])
print(len(tesoros))
