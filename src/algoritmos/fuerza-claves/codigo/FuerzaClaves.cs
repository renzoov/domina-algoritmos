string[] xs = ["a", "b", "c"];
Console.WriteLine(string.Join(" ", Claves(xs, 2)));

// @mostrar
static List<string> Claves(string[] letras, int largo)
{
    List<string> todas = [];
    for (int n = 0; n < Math.Pow(letras.Length, largo); n++) // una opción por número
    {
        string clave = "";
        for (int i = 0, resto = n; i < largo; i++)
        {
            clave = letras[resto % letras.Length] + clave; // la última cifra
            resto /= letras.Length; // y se quita
        }
        todas.Add(clave);
    }
    return todas;
}
// @fin
