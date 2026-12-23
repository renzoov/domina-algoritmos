var tabla = new Conjunto(7);
foreach (int n in new[] { 10, 17, 4 }) tabla.Meter(n);
tabla.Borrar(17);
Console.WriteLine(tabla.Buscar(4) >= 0 ? "si" : "no");
Console.WriteLine(tabla.Buscar(17) >= 0 ? "si" : "no");

// @mostrar
class Conjunto
{
    private const int Libre = -1, Borrada = -2; // las llaves son 0 o más
    private readonly int[] datos;

    public Conjunto(int casillas)
    {
        datos = new int[casillas];
        Array.Fill(datos, Libre);
    }

    public int Buscar(int llave)
    {
        for (int i = 0; i < datos.Length; i++)
        {
            int c = (llave + i) % datos.Length;
            if (datos[c] == llave) return c;
            if (datos[c] == Libre) return -1; // aquí se corta el camino
        }
        return -1;
    }

    public bool Meter(int llave)
    {
        if (Buscar(llave) >= 0) return true;
        for (int i = 0; i < datos.Length; i++)
        {
            int c = (llave + i) % datos.Length;
            if (datos[c] < 0) // libre o borrada
            {
                datos[c] = llave;
                return true;
            }
        }
        return false; // está llena
    }

    public void Borrar(int llave)
    {
        int c = Buscar(llave);
        if (c >= 0) datos[c] = Borrada;
    }
}
// @fin
