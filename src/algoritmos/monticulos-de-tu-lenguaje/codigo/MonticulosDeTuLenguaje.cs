// @mostrar
int[] xs = [5, 2, 8, 1];

PriorityQueue<int, int> menores = new(xs.Select(x => (x, x)));
Console.WriteLine(menores.Dequeue());
Console.WriteLine(menores.Dequeue());

PriorityQueue<int, int> mayores = new(xs.Select(x => (x, -x))); // prioridad al revés
Console.WriteLine(mayores.Dequeue());
// @fin
