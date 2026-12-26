// En el concurso: Console.Write(Resuelve(Console.In));
Console.Write(Resuelve(new StringReader("2\n3\n4 9 2\n5\n1 1 1 5 1\n")));

// @mostrar
static string Resuelve(TextReader entra)
{
    // todo de golpe, sin mirar las líneas
    var datos = entra.ReadToEnd().Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
    var sale = new System.Text.StringBuilder();
    int p = 1;
    for (int casos = int.Parse(datos[0]); casos > 0; casos--)
    {
        int n = int.Parse(datos[p++]), menor = int.MaxValue, mayor = int.MinValue;
        for (int i = 0; i < n; i++, p++)
        {
            int x = int.Parse(datos[p]);
            (menor, mayor) = (Math.Min(menor, x), Math.Max(mayor, x));
        }
        sale.Append(mayor - menor).Append('\n');
    }
    return sale.ToString(); // se escribe una sola vez
}
// @fin
