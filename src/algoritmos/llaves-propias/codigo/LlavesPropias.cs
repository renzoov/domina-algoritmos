var tesoros = new Dictionary<Punto, string>
{
    [new Punto(2, 3)] = "vacio",
    [new Punto(5, 1)] = "mapa",
};
tesoros[new Punto(2, 3)] = "cofre";
Console.WriteLine(tesoros[new Punto(2, 3)]);
Console.WriteLine(tesoros.Count);

// @mostrar
class Punto(int x, int y)
{
    public int X { get; } = x;
    public int Y { get; } = y;

    public override bool Equals(object? otro) =>
        otro is Punto p && X == p.X && Y == p.Y;

    public override int GetHashCode() => HashCode.Combine(X, Y);
}

// Lo mismo, escrito por el compilador:
readonly record struct Punto2(int X, int Y);
// @fin
