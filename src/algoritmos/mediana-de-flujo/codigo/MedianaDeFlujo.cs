var f = new Flujo();
f.Meter(5);
f.Meter(2);
f.Meter(8);
Console.WriteLine(f.Mediana());
f.Meter(9);
f.Meter(1);
Console.WriteLine(f.Mediana());

// @mostrar
class Flujo
{
    // La prioridad cambiada de signo hace que dé el mayor
    readonly PriorityQueue<int, int> bajos = new();
    readonly PriorityQueue<int, int> altos = new();

    public void Meter(int x)
    {
        bajos.Enqueue(x, -x);
        int mayor = bajos.Dequeue(); // pasa el mayor
        altos.Enqueue(mayor, mayor);
        if (altos.Count <= bajos.Count) return;
        int menor = altos.Dequeue(); // vuelve el menor
        bajos.Enqueue(menor, -menor);
    }

    public double Mediana() => bajos.Count > altos.Count
        ? bajos.Peek()
        : (bajos.Peek() + altos.Peek()) / 2.0;
}
// @fin
