int[][] xs = [[50, 5], [40, 2], [18, 6], [60, 4]];
Console.WriteLine(Llena(xs, 10));

// @mostrar
static int Llena(int[][] sacos, int caben) // cada saco: [valor, kilos]
{
    int total = 0;
    foreach (var s in sacos.OrderByDescending(s => (double)s[0] / s[1])) // más valor por kilo, antes
    {
        int lleva = Math.Min(s[1], caben); // entero, o el trozo que quepa
        total += s[0] * lleva / s[1]; // aquí sale exacto
        caben -= lleva;
    }
    return total;
}
// @fin
