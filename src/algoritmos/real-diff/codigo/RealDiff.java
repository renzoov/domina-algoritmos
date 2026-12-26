// @mostrar
List<String> diff(String[] a, String[] b) {
    // largo[i][j]: cuántas líneas comunes hay, en orden, desde a[i] y b[j]
    var largo = new int[a.length + 1][b.length + 1];
    for (int i = a.length - 1; i >= 0; i--)
        for (int j = b.length - 1; j >= 0; j--)
            largo[i][j] = a[i].equals(b[j]) ? 1 + largo[i + 1][j + 1] : Math.max(largo[i + 1][j], largo[i][j + 1]);
    int i = 0, j = 0;
    var sale = new ArrayList<String>();
    while (i < a.length || j < b.length) {
        if (i < a.length && j < b.length && a[i].equals(b[j])) {
            sale.add("= " + a[i++]);
            j++;
        } else if (j == b.length || i < a.length && largo[i + 1][j] >= largo[i][j + 1]) {
            sale.add("- " + a[i++]); // quitarla no pierde nada común
        } else sale.add("+ " + b[j++]);
    }
    return sale;
}
// @fin

void main() {
    IO.println(String.join("\n", diff("pan leche huevos cafe".split(" "), "pan huevos te cafe".split(" "))));
}
