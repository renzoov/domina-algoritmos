// @mostrar
int minimas(int[] monedas, int total) { // -1 si no se puede
    var d = new int[total + 1];
    for (int i = 1; i <= total; i++) {
        d[i] = total + 1; // hace de «imposible»
        for (int m : monedas) {
            if (m <= i) d[i] = Math.min(d[i], 1 + d[i - m]); // la última moneda fue m
        }
    }
    return d[total] <= total ? d[total] : -1;
}

long maneras(int[] monedas, int total) {
    var d = new long[total + 1];
    d[0] = 1;
    for (int m : monedas) { // primero las monedas: así 1+3 y 3+1 son la misma
        for (int i = m; i <= total; i++) d[i] += d[i - m];
    }
    return d[total];
}
// @fin

void main() {
    var ms = new int[]{1, 3, 4};
    IO.println(minimas(ms, 6));
    IO.println(maneras(ms, 6));
}
