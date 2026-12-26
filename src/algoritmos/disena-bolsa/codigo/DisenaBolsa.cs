var b = new Bolsa();
string Di(bool v) => v ? "si" : "no";
Console.WriteLine($"{Di(b.Meter(5))} {Di(b.Meter(7))} {Di(b.Meter(5))}");
Console.WriteLine($"{Di(b.Sacar(5))} {b.AlAzar()}");

// @mostrar
class Bolsa
{
    readonly List<int> xs = []; // los elementos, sin huecos
    readonly Dictionary<int, int> donde = []; // elemento -> su posición en xs

    public bool Meter(int x)
    {
        if (!donde.TryAdd(x, xs.Count)) return false;
        xs.Add(x);
        return true;
    }

    public bool Sacar(int x)
    {
        if (!donde.Remove(x, out int i)) return false;
        int ultimo = xs[^1];
        xs.RemoveAt(xs.Count - 1); // quitar el último es barato
        if (ultimo != x)
        {
            xs[i] = ultimo; // y tapa el hueco
            donde[ultimo] = i;
        }
        return true;
    }

    public int AlAzar() => xs[Random.Shared.Next(xs.Count)];
}
// @fin
