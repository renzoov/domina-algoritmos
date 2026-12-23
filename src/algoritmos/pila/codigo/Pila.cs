var pila = new Pila<int>();
foreach (int n in new[] { 7, 3, 9 }) pila.Poner(n);
Console.WriteLine(pila.Quitar());
Console.WriteLine(pila.Cima());

// @mostrar
class Pila<T>
{
    private readonly List<T> datos = [];

    public bool Vacia => datos.Count == 0;

    public void Poner(T valor) => datos.Add(valor);

    public T Quitar()
    {
        T valor = Cima();
        datos.RemoveAt(datos.Count - 1);
        return valor;
    }

    public T Cima()
    {
        if (Vacia) throw new InvalidOperationException("la pila está vacía");
        return datos[^1];
    }
}
// @fin
