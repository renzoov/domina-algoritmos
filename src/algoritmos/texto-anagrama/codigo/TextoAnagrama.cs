foreach (var (a, b) in new[] { ("roma", "amor"), ("masa", "sama"), ("casa", "saca"), ("casa", "cosa") })
    Console.WriteLine(SonAnagramas(a, b) ? "si" : "no");

// @mostrar
static bool SonAnagramas(string a, string b)
{
    if (a.Length != b.Length) return false;
    var veces = new int[26]; // un contador por letra, de la a a la z
    for (int i = 0; i < a.Length; i++)
    {
        veces[a[i] - 'a']++; // la primera suma
        veces[b[i] - 'a']--; // la segunda resta
    }
    return veces.All(v => v == 0); // todo compensado
}
// @fin
