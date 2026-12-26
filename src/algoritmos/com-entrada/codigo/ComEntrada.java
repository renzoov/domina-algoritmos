// @mostrar
String resuelve(Reader entra) throws IOException {
    var lee = new StreamTokenizer(new BufferedReader(entra)); // de número en número, sin mirar las líneas
    var sale = new StringBuilder();
    lee.nextToken();
    for (int casos = (int) lee.nval; casos > 0; casos--) {
        lee.nextToken();
        int n = (int) lee.nval, menor = Integer.MAX_VALUE, mayor = Integer.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            lee.nextToken();
            menor = Math.min(menor, (int) lee.nval);
            mayor = Math.max(mayor, (int) lee.nval);
        }
        sale.append(mayor - menor).append('\n');
    }
    return sale.toString(); // se escribe una sola vez
}
// @fin

void main() {
    // En el concurso: IO.print(resuelve(new InputStreamReader(System.in)));
    try { IO.print(resuelve(new StringReader("2\n3\n4 9 2\n5\n1 1 1 5 1\n"))); } catch (IOException e) { IO.println(e); }
}
