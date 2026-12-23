var v = new Versiones();
v.Inserta(4);
v.Inserta(2);
v.Inserta(6);
v.Inserta(8);
Console.WriteLine(v.Esta(3, 8) ? "si" : "no");
Console.WriteLine(v.Esta(4, 8) ? "si" : "no");
Console.WriteLine(v.Creados);

// @mostrar
record Nodo(int Valor, Nodo? Izq = null, Nodo? Der = null); // un record no se puede cambiar

class Versiones
{
    readonly List<Nodo?> raices = [null]; // la versión 0, vacía
    public int Creados { get; private set; }

    Nodo Con(Nodo? n, int x) // un árbol nuevo que tiene x
    {
        Creados++;
        if (n == null) return new(x);
        return x < n.Valor ? n with { Izq = Con(n.Izq, x) } : n with { Der = Con(n.Der, x) };
    }

    public void Inserta(int x) => raices.Add(Con(raices[^1], x));

    public bool Esta(int version, int x)
    {
        Nodo? n = raices[version];
        while (n != null && n.Valor != x) n = x < n.Valor ? n.Izq : n.Der;
        return n != null;
    }
}
// @fin
