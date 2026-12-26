// @mostrar
int rectangulo(int[] barras) {
    var pila = new ArrayDeque<Integer>(); // posiciones, de más baja a más alta
    int mejor = 0;
    for (int i = 0; i <= barras.length; i++) {
        int h = i < barras.length ? barras[i] : 0; // el 0 final las saca a todas
        while (!pila.isEmpty() && barras[pila.peek()] >= h) {
            int alto = barras[pila.pop()]; // esta ya no puede seguir a la derecha
            int izq = pila.isEmpty() ? 0 : pila.peek() + 1; // justo detrás de la más baja anterior
            mejor = Math.max(mejor, alto * (i - izq));
        }
        pila.push(i);
    }
    return mejor;
}
// @fin

void main() {
    IO.println(rectangulo(new int[]{2, 4, 5, 3, 1, 4}));
}
