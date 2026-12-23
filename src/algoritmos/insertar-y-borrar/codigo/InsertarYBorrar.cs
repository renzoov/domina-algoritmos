// Cada línea trae «insertar posición valor lista» o «borrar posición lista»
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    string[] campos = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    bool mete = campos[0] == "insertar";
    int[] numeros = campos.Skip(mete ? 3 : 2).Select(int.Parse).ToArray();
    int cantidad = numeros.Length;
    int[] lista = [.. numeros, 0];
    if (mete) Insertar(lista, cantidad, int.Parse(campos[1]), int.Parse(campos[2]));
    else Borrar(lista, cantidad, int.Parse(campos[1]));
    Console.WriteLine(string.Join(' ', lista.Take(mete ? cantidad + 1 : cantidad - 1)));
}

// @mostrar
static void Insertar(int[] lista, int cantidad, int posicion, int valor)
{
    for (int i = cantidad; i > posicion; i--)
    {
        lista[i] = lista[i - 1];
    }
    lista[posicion] = valor;
}

static void Borrar(int[] lista, int cantidad, int posicion)
{
    for (int i = posicion; i < cantidad - 1; i++)
    {
        lista[i] = lista[i + 1];
    }
}
// @fin
