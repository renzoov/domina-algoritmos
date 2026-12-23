var m = new Monticulo([1, 4, 2, 9, 5, 7, 3]);
Console.WriteLine(m.Sacar());
Console.WriteLine(m.Sacar());
Console.WriteLine(m.Sacar());
Console.WriteLine(string.Join(" ", m.Datos));

// @mostrar
class Monticulo(List<int> datos)
{
    public List<int> Datos = datos; // ya cumple la regla

    public int Sacar()
    {
        int menor = Datos[0], ultimo = Datos[^1];
        Datos.RemoveAt(Datos.Count - 1);
        if (Datos.Count > 0)
        {
            Datos[0] = ultimo; // el último tapa el hueco
            Hundir(0);
        }
        return menor;
    }

    void Hundir(int i)
    {
        int n = Datos.Count;
        while (2 * i + 1 < n)
        {
            int h = 2 * i + 1;
            if (h + 1 < n && Datos[h + 1] < Datos[h]) h++; // el menor de los dos hijos
            if (Datos[i] <= Datos[h]) break;
            (Datos[i], Datos[h]) = (Datos[h], Datos[i]);
            i = h;
        }
    }
}
// @fin
