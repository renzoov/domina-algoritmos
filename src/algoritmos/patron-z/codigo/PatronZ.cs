Console.WriteLine(string.Join(" ", TablaZ("ABABCABAB")));

// @mostrar
static int[] TablaZ(string t)
{
    int n = t.Length, izq = 0, der = 0; // el tramo conocido que llega más lejos: [izq, der)
    var z = new int[n];
    z[0] = n;
    for (int i = 1; i < n; i++)
    {
        if (i < der) z[i] = Math.Min(der - i, z[i - izq]); // se copia lo que ya se sabe
        while (i + z[i] < n && t[z[i]] == t[i + z[i]]) z[i]++; // se compara solo lo nuevo
        if (i + z[i] > der) (izq, der) = (i, i + z[i]);
    }
    return z;
}
// @fin
