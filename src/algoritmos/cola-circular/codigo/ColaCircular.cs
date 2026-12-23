var cola = new Cola(3);
foreach (int n in new[] { 7, 3, 9 }) cola.Meter(n);
Console.WriteLine(cola.Sacar());
cola.Meter(5);
while (cola.Cantidad > 0) Console.WriteLine(cola.Sacar());

// @mostrar
class Cola(int capacidad)
{
    private readonly int[] datos = new int[capacidad];
    private int frente = 0;
    public int Cantidad { get; private set; }

    public bool Meter(int valor)
    {
        if (Cantidad == datos.Length) return false; // está llena
        datos[(frente + Cantidad) % datos.Length] = valor;
        Cantidad++;
        return true;
    }

    public int Sacar()
    {
        if (Cantidad == 0) throw new InvalidOperationException("la cola está vacía");
        int valor = datos[frente];
        frente = (frente + 1) % datos.Length;
        Cantidad--;
        return valor;
    }
}
// @fin
