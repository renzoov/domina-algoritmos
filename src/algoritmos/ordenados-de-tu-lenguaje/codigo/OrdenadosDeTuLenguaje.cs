// @mostrar
SortedSet<int> orden = [8, 3, 10, 1, 6]; // un rojinegro

Console.WriteLine(string.Join(" ", orden));
Console.WriteLine(orden.Min);
Console.WriteLine(orden.GetViewBetween(7, int.MaxValue).Min); // el siguiente del 6
// @fin
