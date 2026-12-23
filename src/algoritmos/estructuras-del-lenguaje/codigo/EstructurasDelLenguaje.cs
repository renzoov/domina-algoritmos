// @mostrar
// Lista: arreglo dinámico
List<int> lista = [5, 2, 9];
lista.Add(4);
lista.Sort();                              // 2 4 5 9

// Pila
var pila = new Stack<int>([1, 2]);
int cima = pila.Pop();                     // 2

// Cola
var cola = new Queue<int>([1, 2]);
int primero = cola.Dequeue();              // 1

// Conjunto: sin repetidos
HashSet<int> conjunto = [1, 2, 2, 3];
int distintos = conjunto.Count;            // 3

// Diccionario: de llave a valor
var mapa = new Dictionary<string, int>();
foreach (string palabra in new[] { "sol", "mar", "sol" })
{
    mapa[palabra] = mapa.GetValueOrDefault(palabra) + 1;
}
int veces = mapa["sol"];                   // 2
// @fin
Console.WriteLine(string.Join(" ", lista));
Console.WriteLine(cima);
Console.WriteLine(primero);
Console.WriteLine(distintos);
Console.WriteLine(veces);
