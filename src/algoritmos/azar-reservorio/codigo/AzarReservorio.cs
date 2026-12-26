Console.WriteLine(string.Join(" ", Muestra(Enumerable.Range(1, 100), 3)));

// @mostrar
static List<int> Muestra(IEnumerable<int> flujo, int k)
{
    var elegidos = new List<int>();
    long semilla = 2026;
    int vistos = 0; // los que han pasado antes que x
    foreach (int x in flujo)
    {
        if (vistos < k) elegidos.Add(x); // los primeros k entran
        else
        {
            semilla = semilla * 48271 % 2147483647;
            int j = (int)(semilla % (vistos + 1)); // un puesto entre todos los vistos
            if (j < k) elegidos[j] = x; // le ha tocado un sitio
        }
        vistos++;
    }
    return elegidos;
}
// @fin
