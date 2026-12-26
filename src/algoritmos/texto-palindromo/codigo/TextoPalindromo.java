// @mostrar
boolean esPalindromo(String frase) {
    int i = 0, j = frase.length() - 1;
    while (i < j) {
        char a = frase.charAt(i), b = frase.charAt(j);
        if (!Character.isLetterOrDigit(a)) i++; // un espacio o un signo: se salta
        else if (!Character.isLetterOrDigit(b)) j--;
        else if (Character.toLowerCase(a) != Character.toLowerCase(b)) return false; // sin distinguir mayúsculas
        else { i++; j--; } // iguales: los dos se acercan
    }
    return true;
}
// @fin

void main() {
    IO.println(esPalindromo("Anita, lava la tina") ? "si" : "no");
    IO.println(esPalindromo("Casa roja") ? "si" : "no");
}
