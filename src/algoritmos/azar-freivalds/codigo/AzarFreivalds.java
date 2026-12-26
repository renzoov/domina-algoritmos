// @mostrar
long[] porVector(long[][] m, long[] v) { // solo n × n pasos
    return Arrays.stream(m).mapToLong(fila -> IntStream.range(0, v.length).mapToLong(i -> fila[i] * v[i]).sum()).toArray();
}

boolean pareceBien(long[][] a, long[][] b, long[][] c, int pruebas) { // ¿a × b = c?
    long semilla = 2026;
    while (pruebas-- > 0) {
        var r = new long[c.length];
        for (int i = 0; i < r.length; i++) {
            semilla = semilla * 48271 % 2147483647;
            r[i] = semilla / 1000 % 2; // un 0 o un 1 al azar
        }
        if (!Arrays.equals(porVector(a, porVector(b, r)), porVector(c, r))) return false; // seguro que está mal
    }
    return true; // casi seguro que está bien
}
// @fin

void main() {
    long[][] a = {{1, 2, 0}, {3, 1, 4}, {0, 5, 2}}, b = {{2, 1, 3}, {0, 4, 1}, {1, 2, 2}};
    long[][] bien = {{2, 9, 5}, {10, 15, 18}, {2, 24, 9}}, mal = {{2, 9, 5}, {10, 15, 18}, {2, 24, 8}};
    IO.println((pareceBien(a, b, bien, 20) ? "si" : "no") + " " + (pareceBien(a, b, mal, 20) ? "si" : "no"));
}
