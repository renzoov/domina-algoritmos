// Cada línea trae números para agregar y guiones para quitar el último. Muestra cantidad/capacidad y la lista
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    var lista = new ListaDinamica();
    foreach (string campo in linea.Split(' ', StringSplitOptions.RemoveEmptyEntries))
    {
        if (campo == "-") lista.Quitar();
        else lista.Agregar(int.Parse(campo));
    }
    Console.WriteLine($"{lista.Cantidad}/{lista.Datos.Length}: {string.Join(' ', lista.Datos.Take(lista.Cantidad))}".Trim());
}

// @mostrar
class ListaDinamica
{
    public int[] Datos { get; private set; } = new int[1];
    public int Cantidad { get; private set; }

    public void Agregar(int valor)
    {
        if (Cantidad == Datos.Length) Mudar(Datos.Length * 2);
        Datos[Cantidad] = valor;
        Cantidad++;
    }

    public int Quitar()
    {
        if (Cantidad == 0) throw new InvalidOperationException("la lista está vacía");
        Cantidad--;
        int valor = Datos[Cantidad];
        if (Cantidad > 0 && Cantidad == Datos.Length / 4) Mudar(Datos.Length / 2);
        return valor;
    }

    private void Mudar(int capacidad)
    {
        int[] nuevos = new int[capacidad];
        for (int i = 0; i < Cantidad; i++)
        {
            nuevos[i] = Datos[i];
        }
        Datos = nuevos;
    }
}
// @fin
