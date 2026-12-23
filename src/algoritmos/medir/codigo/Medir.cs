using System.Diagnostics;

long total = 0;
double tiempo = Medir(() => { for (int i = 0; i < 100_000; i++) total += i; }, 5);
Console.WriteLine(tiempo >= 0 && tiempo < 10_000 ? "medido" : "error");

// @mostrar
static double Medir(Action tarea, int veces)
{
    double mejor = double.MaxValue;
    for (int i = 0; i < veces; i++)
    {
        var reloj = Stopwatch.StartNew();
        tarea();
        mejor = Math.Min(mejor, reloj.Elapsed.TotalMilliseconds);
    }
    return mejor;
}
// @fin
