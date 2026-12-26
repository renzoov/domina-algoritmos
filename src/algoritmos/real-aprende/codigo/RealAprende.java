// @mostrar
double[] aprende(double[] xs, double[] ys, int pasos, double ritmo) {
    double w = 0, b = 0; // empieza sin saber nada
    for (int k = 0; k < pasos; k++) {
        double bajaW = 0, bajaB = 0;
        for (int i = 0; i < xs.length; i++) {
            double error = w * xs[i] + b - ys[i]; // cuánto se pasa en este ejemplo
            bajaW += 2 * error * xs[i] / xs.length;
            bajaB += 2 * error / xs.length;
        }
        w -= ritmo * bajaW; // un paso cuesta abajo
        b -= ritmo * bajaB;
    }
    return new double[]{w, b};
}
// @fin

void main() {
    for (int pasos : new int[]{10, 1000}) {
        var r = aprende(new double[]{1, 2, 3, 4}, new double[]{3, 5, 7, 9}, pasos, 0.05);
        IO.println(Math.round(r[0] * 100) + " " + Math.round(r[1] * 100));
    }
}
