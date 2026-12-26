// @mostrar
record Hallazgo(List<Integer> grupo, int probados) {}

boolean comprueba(int[] numeros, List<Integer> grupo, int objetivo) { // rápido: una pasada
    return grupo.stream().mapToInt(i -> numeros[i]).sum() == objetivo;
}

Hallazgo busca(int[] numeros, int objetivo) { // lento: hasta 2^n grupos
    int total = 1 << numeros.length;
    for (int m = 0; m < total; m++) { // cada número en binario es un grupo
        int cual = m;
        var grupo = IntStream.range(0, numeros.length).filter(i -> (cual >> i & 1) == 1).boxed().toList();
        if (comprueba(numeros, grupo, objetivo)) return new Hallazgo(grupo, m + 1);
    }
    return new Hallazgo(null, total);
}
// @fin

void main() {
    int[] xs = {14, 23, 8, 31, 17, 42, 5, 29};
    var r = busca(xs, 130);
    IO.println(String.join(" ", r.grupo().stream().map(i -> "" + xs[i]).toList()));
    IO.println(r.probados());
    IO.println(comprueba(xs, r.grupo(), 130) ? "si" : "no");
}
