// @mostrar
long mezcla(String texto) { // un hash de 31 bits, bien revuelto
    long h = 2026;
    for (char letra : texto.toCharArray()) h = (h * 48271 + letra) % 2147483647;
    for (int i = 0; i < 3; i++) h = (h ^ (h >> 15)) * 48271 % 2147483647;
    return h;
}

long distintos(Stream<String> visitas, int m) {
    var racha = new int[m];
    visitas.forEach(v -> {
        long h = mezcla(v), resto = h / m;
        int grupo = (int) (h % m);
        int r = Math.min(24, 1 + Long.numberOfTrailingZeros(resto)); // ceros seguidos al final, más uno
        racha[grupo] = Math.max(racha[grupo], r); // solo se guarda la mejor racha
    });
    double total = 0.7183 * m * m / Arrays.stream(racha).mapToDouble(r -> Math.pow(2, -r)).sum();
    long vacios = Arrays.stream(racha).filter(r -> r == 0).count();
    if (total <= 2.5 * m && vacios > 0) total = m * Math.log((double) m / vacios); // con pocos, se cuentan los vacíos
    return Math.round(total);
}
// @fin

void main() {
    IO.println(distintos(IntStream.range(0, 2000).mapToObj(i -> "visita" + i % 1000), 256) + " "
        + distintos(IntStream.range(0, 40000).mapToObj(i -> "visita" + i % 20000), 256));
}
