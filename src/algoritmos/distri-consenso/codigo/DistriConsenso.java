// @mostrar
boolean gana(int[] apuntes, int candidato) { // cada uno vota solo a quien sabe tanto como él
    long votos = Arrays.stream(apuntes).filter(suyos -> apuntes[candidato] >= suyos).count();
    return votos > apuntes.length / 2; // más de la mitad
}

int definitivos(int[] apuntes) { // los que ya tiene la mayoría
    var orden = Arrays.stream(apuntes).sorted().toArray();
    return orden[(orden.length - 1) / 2]; // de menor a mayor
}
// @fin

void main() {
    int[] apuntes = {5, 5, 4, 3, 3};
    IO.println((gana(apuntes, 0) ? "si" : "no") + " " + (gana(apuntes, 4) ? "si" : "no"));
    IO.println(definitivos(apuntes));
}
