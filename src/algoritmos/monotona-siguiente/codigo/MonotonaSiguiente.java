// @mostrar
int[] siguienteMayor(int[] xs) {
    var sale = new int[xs.length];
    Arrays.fill(sale, -1); // -1: no hay ninguno
    var esperan = new ArrayDeque<Integer>(); // posiciones que aún no lo han encontrado
    for (int i = 0; i < xs.length; i++) {
        while (!esperan.isEmpty() && xs[esperan.peek()] < xs[i])
            sale[esperan.pop()] = xs[i]; // es la respuesta que esperaba
        esperan.push(i);
    }
    return sale;
}
// @fin

void main() {
    IO.println(String.join(" ", Arrays.stream(siguienteMayor(new int[]{2, 1, 5, 3, 4})).mapToObj(String::valueOf).toList()));
}
