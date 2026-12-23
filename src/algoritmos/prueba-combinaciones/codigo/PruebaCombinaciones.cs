Console.WriteLine(string.Join(" ", Equipos(4, 2)));

// @mostrar
static List<string> Equipos(int n, int k)
{
    List<string> hallados = [];
    List<int> equipo = [];
    void Probar(int desde)
    {
        if (equipo.Count == k)
        {
            hallados.Add(string.Concat(equipo));
            return;
        }
        int faltan = k - equipo.Count;
        for (int x = desde; x <= n - faltan + 1; x++) // deja sitio para los que faltan
        {
            equipo.Add(x);
            Probar(x + 1); // solo mayores que x
            equipo.RemoveAt(equipo.Count - 1);
        }
    }
    Probar(1);
    return hallados;
}
// @fin
