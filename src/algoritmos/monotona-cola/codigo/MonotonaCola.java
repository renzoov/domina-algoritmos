// @mostrar
List<Integer> maximos(int[] xs, int k) {
    var cola = new ArrayDeque<Integer>(); // posiciones, de mayor a menor valor
    var sale = new ArrayList<Integer>();
    for (int i = 0; i < xs.length; i++) {
        while (!cola.isEmpty() && xs[cola.peekLast()] <= xs[i]) cola.pollLast(); // nunca más será el mayor
        cola.addLast(i);
        if (cola.peekFirst() == i - k) cola.pollFirst(); // el mayor ha salido de la ventana
        if (i >= k - 1) sale.add(xs[cola.peekFirst()]); // el mayor está siempre delante
    }
    return sale;
}
// @fin

void main() {
    IO.println(String.join(" ", maximos(new int[]{4, 2, 1, 5, 3, 2, 1}, 3).stream().map(String::valueOf).toList()));
}
