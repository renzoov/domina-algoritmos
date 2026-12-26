foreach (int pasos in new[] { 10, 1000 })
{
    var (w, b) = Aprende([1, 2, 3, 4], [3, 5, 7, 9], pasos);
    Console.WriteLine($"{Math.Round(w * 100)} {Math.Round(b * 100)}");
}

// @mostrar
static (double W, double B) Aprende(double[] xs, double[] ys, int pasos, double ritmo = 0.05)
{
    double w = 0, b = 0; // empieza sin saber nada
    for (int k = 0; k < pasos; k++)
    {
        var errores = xs.Zip(ys, (x, y) => w * x + b - y).ToArray(); // cuánto se pasa en cada ejemplo
        double bajaW = 2 * errores.Zip(xs, (e, x) => e * x).Average();
        double bajaB = 2 * errores.Average();
        w -= ritmo * bajaW; // un paso cuesta abajo
        b -= ritmo * bajaB;
    }
    return (w, b);
}
// @fin
