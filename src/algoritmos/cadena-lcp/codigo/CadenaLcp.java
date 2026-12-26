// @mostrar
int[] lcp(String t, int[] sufijos) {
    int n = t.length(), h = 0;
    int[] puesto = new int[n], res = new int[n];
    for (int k = 0; k < n; k++) puesto[sufijos[k]] = k; // en qué puesto quedó cada sufijo
    for (int i = 0; i < n; i++) { // en el orden del texto, no en el del arreglo
        if (puesto[i] == 0) { h = 0; continue; } // el primero no tiene anterior
        int j = sufijos[puesto[i] - 1]; // el sufijo que va justo antes
        while (i + h < n && j + h < n && t.charAt(i + h) == t.charAt(j + h)) h++;
        res[puesto[i]] = h;
        h = Math.max(0, h - 1); // el siguiente comparte, como mínimo, una menos
    }
    return res;
}
// @fin

void main() {
    var piezas = new ArrayList<String>();
    for (int x : lcp("banana", new int[]{5, 3, 1, 0, 4, 2})) piezas.add("" + x);
    IO.println(String.join(" ", piezas));
}
