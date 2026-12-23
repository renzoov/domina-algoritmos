Console.WriteLine(string.Join(" ", Vecinas(4, 5, 1, 2)));
Console.WriteLine(string.Join(" ", Vecinas(4, 5, 0, 0)));

// @mostrar
static List<int> Vecinas(int filas, int columnas, int f, int c)
{
    (int, int)[] pasos = [(-1, 0), (1, 0), (0, -1), (0, 1)]; // arriba, abajo, izquierda, derecha
    List<int> r = [];
    foreach (var (df, dc) in pasos)
    {
        int x = f + df, y = c + dc;
        if (x >= 0 && x < filas && y >= 0 && y < columnas) r.Add(x * columnas + y); // ¿dentro?
    }
    return r;
}
// @fin
