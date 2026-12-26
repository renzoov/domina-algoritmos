// @mostrar
boolean esSubsecuencia(String corta, String larga) {
    int i = 0; // cuántas letras de la corta ya están
    for (char c : larga.toCharArray()) {
        if (i < corta.length() && corta.charAt(i) == c) i++; // encontrada: a por la siguiente
    }
    return i == corta.length();
}
// @fin

void main() {
    IO.println(esSubsecuencia("mulo", "murcielago") ? "si" : "no");
    IO.println(esSubsecuencia("lomo", "murcielago") ? "si" : "no");
}
