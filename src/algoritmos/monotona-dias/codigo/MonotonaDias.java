// @mostrar
int[] dias(int[] temperaturas) {
    var espera = new int[temperaturas.length];
    for (int i = temperaturas.length - 2; i >= 0; i--) { // de atrás hacia delante
        int j = i + 1;
        while (temperaturas[j] <= temperaturas[i] && espera[j] > 0) j += espera[j]; // salta a uno más cálido que j
        if (temperaturas[j] > temperaturas[i]) espera[i] = j - i;
    }
    return espera;
}
// @fin

void main() {
    IO.println(String.join(" ", Arrays.stream(dias(new int[]{20, 18, 19, 23, 21, 24})).mapToObj(String::valueOf).toList()));
}
