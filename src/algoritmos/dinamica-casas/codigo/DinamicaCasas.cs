int[] xs = [6, 7, 1, 3, 8, 2, 4];
Console.WriteLine(string.Join(" ", Casas(xs)));

// @mostrar
static int[] Casas(int[] monedas)
{
    var mejor = new int[monedas.Length]; // mejor[i]: usando solo las casas 0 a i
    for (int i = 0; i < monedas.Length; i++)
    {
        int sinElla = i > 0 ? mejor[i - 1] : 0;
        int conElla = monedas[i] + (i > 1 ? mejor[i - 2] : 0);
        mejor[i] = Math.Max(sinElla, conElla);
    }
    return mejor;
}
// @fin
