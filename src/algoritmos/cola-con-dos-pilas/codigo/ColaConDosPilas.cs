var cola = new Cola<int>();
foreach (int n in new[] { 1, 2, 3 }) cola.Meter(n);
Console.WriteLine(cola.Sacar());
cola.Meter(4);
for (int i = 0; i < 3; i++) Console.WriteLine(cola.Sacar());

// @mostrar
class Cola<T>
{
    private readonly Stack<T> entrada = new();
    private readonly Stack<T> salida = new();

    public void Meter(T valor) => entrada.Push(valor);

    public T Sacar()
    {
        if (salida.Count == 0) // solo si está vacía
        {
            while (entrada.Count > 0) salida.Push(entrada.Pop());
        }
        return salida.Pop();
    }
}
// @fin
