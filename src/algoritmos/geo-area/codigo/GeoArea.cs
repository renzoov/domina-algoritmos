Console.WriteLine(Area([(0, 0), (5, 1), (3, 4), (1, 4)]).ToString(System.Globalization.CultureInfo.InvariantCulture));

// @mostrar
static double Area((long X, long Y)[] figura)
{
    long doble = 0;
    var a = figura[^1];
    foreach (var b in figura)
    {
        doble += a.X * b.Y - a.Y * b.X; // el triángulo con el origen, con su signo
        a = b;
    }
    return Math.Abs(doble) / 2.0;
}
// @fin
