var tabla = new Tabla(5);
tabla.Poner(12, "sol");
tabla.Poner(22, "mar");
tabla.Poner(7, "luz");
Console.WriteLine(tabla.Buscar(22));
tabla.Borrar(22);
Console.WriteLine(tabla.Buscar(7));
tabla.Poner(7, "pez");
Console.WriteLine(tabla.Buscar(7));

// @mostrar
class Par(int llave, string valor)
{
    public int Llave = llave;
    public string Valor = valor;
}

class Tabla
{
    private readonly List<Par>[] listas;

    public Tabla(int casillas)
    {
        listas = new List<Par>[casillas];
        for (int i = 0; i < casillas; i++) listas[i] = [];
    }

    private List<Par> ListaDe(int llave) => listas[llave % listas.Length];

    public void Poner(int llave, string valor)
    {
        var par = ListaDe(llave).Find(p => p.Llave == llave);
        if (par != null) par.Valor = valor; // ya estaba: cambia el valor
        else ListaDe(llave).Add(new Par(llave, valor));
    }

    public string? Buscar(int llave) => ListaDe(llave).Find(p => p.Llave == llave)?.Valor;

    public void Borrar(int llave) => ListaDe(llave).RemoveAll(p => p.Llave == llave);
}
// @fin
