(double, double)[] u = [(0, 0), (6, 0), (6, 5), (4, 5), (4, 2), (2, 2), (2, 5), (0, 5)];
string Di(bool v) => v ? "si" : "no";
Console.WriteLine($"{Di(Dentro(u, 1, 3))} {Di(Dentro(u, 3, 4))} {Di(Dentro(u, 7, 1))}");

// @mostrar
static bool Dentro((double X, double Y)[] figura, double px, double py)
{
    bool esta = false;
    var a = figura[^1];
    foreach (var b in figura) // cada lado, de a hasta b
    {
        if (a.Y > py != b.Y > py) // el lado pasa por la altura del punto
        {
            double corte = a.X + (py - a.Y) * (b.X - a.X) / (b.Y - a.Y);
            if (px < corte) esta = !esta; // un cruce a la derecha
        }
        a = b;
    }
    return esta;
}
// @fin
