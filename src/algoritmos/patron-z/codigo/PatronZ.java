// @mostrar
int[] tablaZ(String t) {
    int n = t.length(), izq = 0, der = 0; // el tramo conocido que llega más lejos: [izq, der)
    var z = new int[n];
    z[0] = n;
    for (int i = 1; i < n; i++) {
        if (i < der) z[i] = Math.min(der - i, z[i - izq]); // se copia lo que ya se sabe
        while (i + z[i] < n && t.charAt(z[i]) == t.charAt(i + z[i])) z[i]++; // se compara solo lo nuevo
        if (i + z[i] > der) { izq = i; der = i + z[i]; }
    }
    return z;
}
// @fin

void main() {
    var piezas = new ArrayList<String>();
    for (int x : tablaZ("ABABCABAB")) piezas.add("" + x);
    IO.println(String.join(" ", piezas));
}
