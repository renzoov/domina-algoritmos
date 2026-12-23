// @mostrar
List<String> equipos(int n, int k) {
    var hallados = new ArrayList<String>();
    probar(n, k, 1, "", hallados);
    return hallados;
}

void probar(int n, int faltan, int desde, String equipo, List<String> hallados) {
    if (faltan == 0) {
        hallados.add(equipo);
        return;
    }
    for (int x = desde; x <= n - faltan + 1; x++) { // deja sitio para los que faltan
        probar(n, faltan - 1, x + 1, equipo + x, hallados); // solo mayores que x
    }
}
// @fin

void main() {
    IO.println(String.join(" ", equipos(4, 2)));
}
