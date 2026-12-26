Console.WriteLine(PalindromoMasLargo("bananas"));
Console.WriteLine(PalindromoMasLargo("xnoonz"));

// @mostrar
static string PalindromoMasLargo(string texto)
{
    var t = "|" + string.Join("|", texto.ToCharArray()) + "|"; // con separadores, todos tienen una letra en el centro
    var r = new int[t.Length]; // r[i]: cuánto crece desde i hacia cada lado
    int centro = 0, der = 0, m = 0; // centro y der: el palíndromo que llega más a la derecha
    for (int i = 0; i < t.Length; i++)
    {
        if (i < der) r[i] = Math.Min(der - i, r[2 * centro - i]); // lo que dice su espejo
        while (i - r[i] > 0 && i + r[i] + 1 < t.Length && t[i - r[i] - 1] == t[i + r[i] + 1]) r[i]++;
        if (i + r[i] > der) (centro, der) = (i, i + r[i]);
        if (r[i] > r[m]) m = i; // el mejor hasta ahora
    }
    return texto[((m - r[m]) / 2)..((m + r[m]) / 2)];
}
// @fin
