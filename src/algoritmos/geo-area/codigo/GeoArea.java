// @mostrar
double area(long[][] figura) {
    long doble = 0;
    var a = figura[figura.length - 1];
    for (var b : figura) {
        doble += a[0] * b[1] - a[1] * b[0]; // el triángulo con el origen, con su signo
        a = b;
    }
    return Math.abs(doble) / 2.0;
}
// @fin

void main() {
    IO.println(area(new long[][]{{0, 0}, {5, 1}, {3, 4}, {1, 4}}));
}
