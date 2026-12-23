var m = new Monticulo();
m.Meter(5);
m.Meter(9);
m.Meter(4);
m.Meter(1);
m.Meter(2);
Console.WriteLine(string.Join(" ", m.Datos));

// @mostrar
class Monticulo
{
    public List<int> Datos = [];

    public void Meter(int x)
    {
        Datos.Add(x); // al final, para no dejar huecos
        int i = Datos.Count - 1;
        while (i > 0)
        {
            int padre = (i - 1) / 2;
            if (Datos[padre] <= Datos[i]) break; // ya está en su sitio
            (Datos[i], Datos[padre]) = (Datos[padre], Datos[i]);
            i = padre;
        }
    }
}
// @fin
