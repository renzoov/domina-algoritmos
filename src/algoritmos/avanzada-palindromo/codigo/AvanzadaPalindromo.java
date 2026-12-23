// @mostrar
int palindromo(String s) {
    int n = s.length();
    var d = new int[n][n]; // d[i][j]: el mejor entre i y j
    for (int i = n - 1; i >= 0; i--) { // de abajo arriba: lo de dentro ya está
        d[i][i] = 1;
        for (int j = i + 1; j < n; j++) {
            if (s.charAt(i) == s.charAt(j)) d[i][j] = d[i + 1][j - 1] + 2; // los dos extremos sirven
            else d[i][j] = Math.max(d[i + 1][j], d[i][j - 1]); // sobra uno
        }
    }
    return d[0][n - 1];
}
// @fin

void main() {
    IO.println(palindromo("CARACOL"));
}
