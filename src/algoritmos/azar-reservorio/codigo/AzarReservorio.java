// @mostrar
List<Integer> muestra(Iterable<Integer> flujo, int k) {
    var elegidos = new ArrayList<Integer>();
    long semilla = 2026;
    int vistos = 0; // los que han pasado antes que x
    for (int x : flujo) {
        if (vistos < k) elegidos.add(x); // los primeros k entran
        else {
            semilla = semilla * 48271 % 2147483647;
            int j = (int) (semilla % (vistos + 1)); // un puesto entre todos los vistos
            if (j < k) elegidos.set(j, x); // le ha tocado un sitio
        }
        vistos++;
    }
    return elegidos;
}
// @fin

void main() {
    var r = muestra(IntStream.rangeClosed(1, 100).boxed().toList(), 3);
    IO.println(String.join(" ", r.stream().map(String::valueOf).toList()));
}
