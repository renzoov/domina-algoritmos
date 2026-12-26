// @mostrar
int unicos(int[] xs) {
    int escribe = 0; // hasta aquí, la lista ya está limpia
    for (int x : xs) { // el que lee mira todos
        if (escribe == 0 || x != xs[escribe - 1]) xs[escribe++] = x; // nuevo: se queda
    }
    return escribe; // cuántos valen
}
// @fin

void main() {
    int[] xs = {1, 1, 2, 2, 2, 5};
    int n = unicos(xs);
    IO.println(n);
    IO.println(String.join(" ", Arrays.stream(xs).limit(n).mapToObj(String::valueOf).toList()));
}
