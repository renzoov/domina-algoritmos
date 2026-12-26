// @mostrar
int ganancia(int[] precios) {
    int nunca = Integer.MIN_VALUE / 2; // la mitad: sumarle o restarle un precio no se desborda
    int tengo = nunca, vendo = nunca, libre = 0;
    for (int p : precios) {
        int t = Math.max(tengo, libre - p); // la tenía, o la compro hoy
        int l = Math.max(libre, vendo); // sigo sin nada, o descanso tras vender ayer
        vendo = tengo + p; // la vendo hoy
        tengo = t;
        libre = l;
    }
    return Math.max(vendo, libre);
}
// @fin

void main() {
    IO.println(ganancia(new int[]{3, 5, 1, 4, 6, 2, 7}));
}
