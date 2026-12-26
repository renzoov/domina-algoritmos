int[] fila = [10, 12, 14, 16, 18, 20, 20, 20, 20];
Console.WriteLine(Rachas(fila).Count);
var rs = Rachas(Diferencias(fila));
Console.WriteLine(string.Join(" ", rs.Select(r => $"{r.Valor}x{r.Veces}")));
if (!Recupera(rs).SequenceEqual(fila)) Console.WriteLine("mal");

// @mostrar
static int[] Diferencias(int[] xs) => // cada uno, menos el anterior
    [.. xs.Select((x, i) => x - (i > 0 ? xs[i - 1] : 0))];

static List<(int Valor, int Veces)> Rachas(int[] xs)
{
    var sale = new List<(int Valor, int Veces)>();
    foreach (int x in xs)
    {
        if (sale.Count > 0 && sale[^1].Valor == x) sale[^1] = (x, sale[^1].Veces + 1);
        else sale.Add((x, 1));
    }
    return sale;
}

static List<int> Recupera(List<(int Valor, int Veces)> rs) // al revés, sin perder nada
{
    var xs = new List<int>();
    int va = 0;
    foreach (var (d, veces) in rs)
        for (int i = 0; i < veces; i++) xs.Add(va += d);
    return xs;
}
// @fin
