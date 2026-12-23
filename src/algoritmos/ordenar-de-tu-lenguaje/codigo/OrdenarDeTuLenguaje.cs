int[] lista = [5, 10, 1, 9];
Console.WriteLine(string.Join(" ", EnOrden(lista)));
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int[] EnOrden(int[] lista) => [.. lista.Order()]; // un arreglo nuevo
// @fin
