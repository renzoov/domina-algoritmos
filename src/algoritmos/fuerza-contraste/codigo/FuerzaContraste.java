// @mostrar
int lenta(List<Integer> xs) { // la mayor suma de dos: prueba todas las parejas
    int mejor = Integer.MIN_VALUE;
    for (int i = 0; i < xs.size(); i++) {
        for (int j = 0; j < i; j++) mejor = Math.max(mejor, xs.get(i) + xs.get(j));
    }
    return mejor;
}

int rapida(List<Integer> xs) { // se queda con los dos mayores. Tiene un fallo
    int primero = 0, segundo = 0;
    for (int x : xs) {
        if (x > primero) {
            segundo = primero;
            primero = x;
        } else if (x > segundo) {
            segundo = x;
        }
    }
    return primero + segundo;
}

List<Integer> buscaFallo() {
    for (int a = -1; a <= 2; a++) { // todos los casos pequeños
        for (int b = -1; b <= 2; b++) {
            for (var xs : List.of(List.of(a, b), List.of(a, b, 0), List.of(a, b, 1))) {
                if (lenta(xs) != rapida(xs)) return xs;
            }
        }
    }
    return List.of();
}
// @fin

void main() {
    IO.println(buscaFallo().stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
