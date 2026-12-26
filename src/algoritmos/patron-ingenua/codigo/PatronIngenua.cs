Console.WriteLine(string.Join(" ", Buscar("banana", "ana")));

// @mostrar
static List<int> Buscar(string texto, string patron)
{
    int n = texto.Length, m = patron.Length;
    var donde = new List<int>();
    for (int i = 0; i + m <= n; i++) // cada comienzo posible
    {
        int j = 0;
        while (j < m && texto[i + j] == patron[j]) j++; // otra letra que coincide
        if (j == m) donde.Add(i); // coincidieron todas
    }
    return donde;
}
// @fin
