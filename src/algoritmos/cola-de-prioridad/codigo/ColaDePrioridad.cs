var c = new ColaDePrioridad();
c.Meter("correo", 3);
c.Meter("fuego", 1);
c.Meter("foto", 3);
Console.WriteLine(c.Sacar());
Console.WriteLine(c.Sacar());
Console.WriteLine(c.Sacar());

// @mostrar
class ColaDePrioridad
{
    // La prioridad es una pareja: la urgencia y, para desempatar, el turno
    readonly PriorityQueue<string, (int, int)> datos = new();
    int turno = 0;

    public void Meter(string tarea, int urgencia) =>
        datos.Enqueue(tarea, (urgencia, turno++));

    public string Sacar() => datos.Dequeue();
}
// @fin
