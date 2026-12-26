using System.Text;

var c = Comprime(".....##....#");
Console.WriteLine(c);
Console.WriteLine(Descomprime(c));

// @mostrar
static string Comprime(string t)
{
    var sale = new StringBuilder();
    for (int i = 0, j = 0; i < t.Length; i = j)
    {
        while (j < t.Length && t[j] == t[i]) j++; // la racha sigue
        sale.Append(j - i).Append(t[i]); // cuántas y cuál
    }
    return sale.ToString();
}

static string Descomprime(string c)
{
    var sale = new StringBuilder();
    int veces = 0;
    foreach (char x in c)
    {
        if (char.IsDigit(x)) veces = veces * 10 + (x - '0'); // puede tener varias cifras
        else
        {
            sale.Append(x, veces);
            veces = 0;
        }
    }
    return sale.ToString();
}
// @fin
