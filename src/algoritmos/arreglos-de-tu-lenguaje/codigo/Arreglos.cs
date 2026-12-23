// @mostrar
List<int> lista = [5, 8, 2, 6];
int ultimo = lista[^1];                  // 6
lista.Add(9);                            // 5 8 2 6 9
lista.Insert(1, 7);                      // 5 7 8 2 6 9
lista.RemoveAt(0);                       // 7 8 2 6 9
List<int> tramo = lista.GetRange(1, 3);  // 8 2 6
List<int> copia = [.. lista];
copia[0] = 0;                            // lista no cambia
// @fin
Console.WriteLine(ultimo);
Console.WriteLine(string.Join(' ', tramo));
Console.WriteLine(string.Join(' ', lista));
Console.WriteLine(string.Join(' ', copia));
