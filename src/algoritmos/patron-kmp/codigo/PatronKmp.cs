Console.WriteLine(string.Join(" ", Tabla("ABABC")));
Console.WriteLine(string.Join(" ", Buscar("ABABABC", "ABABC")));

// @mostrar
static int[] Tabla(string p)
{
    var b = new int[p.Length]; // b[i]: el borde más largo de p[0..i]
    for (int i = 1, k = 0; i < p.Length; i++)
    {
        while (k > 0 && p[i] != p[k]) k = b[k - 1]; // no sigue: se prueba un borde más corto
        if (p[i] == p[k]) k++;
        b[i] = k;
    }
    return b;
}

static List<int> Buscar(string texto, string p)
{
    var b = Tabla(p);
    var donde = new List<int>();
    int k = 0; // cuántas letras del patrón ya coinciden
    for (int i = 0; i < texto.Length; i++) // i nunca retrocede
    {
        while (k > 0 && texto[i] != p[k]) k = b[k - 1];
        if (texto[i] == p[k]) k++;
        if (k == p.Length)
        {
            donde.Add(i - k + 1);
            k = b[k - 1]; // se sigue buscando
        }
    }
    return donde;
}
// @fin
