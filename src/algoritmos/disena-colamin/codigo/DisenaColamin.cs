var c = new ColaMin();
foreach (int x in new[] { 5, 3, 4 }) c.Poner(x);
Console.WriteLine(c.Minimo);
Console.WriteLine($"{c.Quitar()} {c.Quitar()}");
Console.WriteLine(c.Minimo);

// @mostrar
class PilaMin
{
    readonly Stack<(int X, int Min)> xs = new(); // parejas: valor y mínimo hasta ahí

    public bool Vacia => xs.Count == 0;
    public int Minimo => Vacia ? int.MaxValue : xs.Peek().Min;
    public void Poner(int x) => xs.Push((x, Math.Min(x, Minimo)));
    public int Quitar() => xs.Pop().X;
}

class ColaMin
{
    readonly PilaMin entra = new(), sale = new();

    public int Minimo => Math.Min(entra.Minimo, sale.Minimo);
    public void Poner(int x) => entra.Poner(x);

    public int Quitar()
    {
        if (sale.Vacia) // se da la vuelta solo cuando hace falta
            while (!entra.Vacia) sale.Poner(entra.Quitar());
        return sale.Quitar();
    }
}
// @fin
