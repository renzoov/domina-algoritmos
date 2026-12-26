long[][] a = [[1, 2, 0], [3, 1, 4], [0, 5, 2]], b = [[2, 1, 3], [0, 4, 1], [1, 2, 2]];
long[][] bien = [[2, 9, 5], [10, 15, 18], [2, 24, 9]], mal = [[2, 9, 5], [10, 15, 18], [2, 24, 8]];
Console.WriteLine($"{(PareceBien(a, b, bien) ? "si" : "no")} {(PareceBien(a, b, mal) ? "si" : "no")}");

// @mostrar
static long[] PorVector(long[][] m, long[] v) => // solo n × n pasos
    [.. m.Select(fila => fila.Zip(v, (a, x) => a * x).Sum())];

static bool PareceBien(long[][] a, long[][] b, long[][] c, int pruebas = 20) // ¿a × b = c?
{
    long semilla = 2026;
    while (pruebas-- > 0)
    {
        var r = new long[c.Length];
        for (int i = 0; i < r.Length; i++)
        {
            semilla = semilla * 48271 % 2147483647;
            r[i] = semilla / 1000 % 2; // un 0 o un 1 al azar
        }
        if (!PorVector(a, PorVector(b, r)).SequenceEqual(PorVector(c, r))) return false; // seguro que está mal
    }
    return true; // casi seguro que está bien
}
// @fin
