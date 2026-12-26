// @mostrar
int equilibrado(int[] bits) {
    var primera = new HashMap<Integer, Integer>(Map.of(0, -1)); // el balance 0 está antes de empezar
    int balance = 0, mejor = 0;
    for (int i = 0; i < bits.length; i++) {
        balance += bits[i] == 1 ? 1 : -1; // uno suma, cero resta
        var antes = primera.putIfAbsent(balance, i); // solo la primera vez: así sale más largo
        if (antes != null) mejor = Math.max(mejor, i - antes);
    }
    return mejor;
}
// @fin

void main() {
    IO.println(equilibrado(new int[]{1, 0, 1, 1, 1, 0, 0}));
}
