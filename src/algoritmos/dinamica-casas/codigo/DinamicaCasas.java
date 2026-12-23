// @mostrar
int[] casas(int[] monedas) {
    var mejor = new int[monedas.length]; // mejor[i]: usando solo las casas 0 a i
    for (int i = 0; i < monedas.length; i++) {
        int sinElla = i > 0 ? mejor[i - 1] : 0;
        int conElla = monedas[i] + (i > 1 ? mejor[i - 2] : 0);
        mejor[i] = Math.max(sinElla, conElla);
    }
    return mejor;
}
// @fin

void main() {
    var xs = new int[]{6, 7, 1, 3, 8, 2, 4};
    IO.println(Arrays.stream(casas(xs)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
