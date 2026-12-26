// @mostrar
String palindromoMasLargo(String texto) {
    var t = "|" + String.join("|", texto.split("")) + "|"; // con separadores, todos tienen una letra en el centro
    var r = new int[t.length()]; // r[i]: cuánto crece desde i hacia cada lado
    int centro = 0, der = 0, m = 0; // centro y der: el palíndromo que llega más a la derecha
    for (int i = 0; i < t.length(); i++) {
        if (i < der) r[i] = Math.min(der - i, r[2 * centro - i]); // lo que dice su espejo
        while (i - r[i] > 0 && i + r[i] + 1 < t.length() && t.charAt(i - r[i] - 1) == t.charAt(i + r[i] + 1)) r[i]++;
        if (i + r[i] > der) { centro = i; der = i + r[i]; }
        if (r[i] > r[m]) m = i; // el mejor hasta ahora
    }
    return texto.substring((m - r[m]) / 2, (m + r[m]) / 2);
}
// @fin

void main() {
    IO.println(palindromoMasLargo("bananas"));
    IO.println(palindromoMasLargo("xnoonz"));
}
