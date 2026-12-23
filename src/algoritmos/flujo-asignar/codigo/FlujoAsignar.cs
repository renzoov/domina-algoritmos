int[][] g = [[1, 2, 6], [2, 6, 7], [5, 4, 6]];
Console.WriteLine(string.Join(" ", Asigna(g)));

// @mostrar
static int[] Asigna(int[][] costo)
{
    int n = costo.Length;
    var dueno = new int[n];
    Array.Fill(dueno, -1);
    for (int nueva = 0; nueva < n; nueva++) // llega una persona
    {
        int[] sube = [.. costo[nueva]], viene = new int[n]; // lo que sube el total si se ocupa cada tarea
        Array.Fill(viene, -1);
        for (bool cambia = true; cambia;) // Bellman-Ford
        {
            cambia = false;
            for (int t = 0; t < n; t++)
            {
                if (dueno[t] == -1) continue;
                int[] suyo = costo[dueno[t]]; // ¿y si deja la t y pasa a la u?
                for (int u = 0; u < n; u++)
                {
                    int total = sube[t] - suyo[t] + suyo[u];
                    if (total >= sube[u]) continue;
                    (sube[u], viene[u], cambia) = (total, t, true);
                }
            }
        }
        int libre = Enumerable.Range(0, n).Where(u => dueno[u] == -1).MinBy(u => sube[u]);
        for (; viene[libre] != -1; libre = viene[libre]) dueno[libre] = dueno[viene[libre]]; // los cambios
        dueno[libre] = nueva;
    }
    return dueno;
}
// @fin
