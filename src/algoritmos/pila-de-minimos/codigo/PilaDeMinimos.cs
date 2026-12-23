var pila = new PilaDeMinimos();
foreach (int n in new[] { 5, 7, 3 }) pila.Poner(n);
Console.WriteLine(pila.Minimo());
pila.Quitar();
Console.WriteLine(pila.Minimo());

// @mostrar
class PilaDeMinimos
{
    private readonly Stack<int> datos = new();
    private readonly Stack<int> minimos = new();

    public void Poner(int valor)
    {
        datos.Push(valor);
        minimos.Push(minimos.Count == 0 ? valor : Math.Min(valor, minimos.Peek()));
    }

    public int Quitar()
    {
        minimos.Pop();
        return datos.Pop();
    }

    public int Minimo() => minimos.Peek();
}
// @fin
