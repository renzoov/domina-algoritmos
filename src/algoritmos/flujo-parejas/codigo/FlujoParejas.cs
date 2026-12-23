int[][] g = [[0, 1], [0], [1, 2, 3], [2]];
Console.WriteLine(string.Join(" ", Empareja(g, 4)));

// @mostrar
static int[] Empareja(int[][] sabe, int tareas)
{
    var dueno = new int[tareas]; // quién hace cada tarea
    Array.Fill(dueno, -1);
    bool Coloca(int persona, HashSet<int> vistas)
    {
        foreach (int t in sabe[persona])
        {
            if (!vistas.Add(t)) continue;
            if (dueno[t] != -1 && !Coloca(dueno[t], vistas)) continue; // ocupada, y no se puede cambiar
            dueno[t] = persona;
            return true;
        }
        return false;
    }
    for (int persona = 0; persona < sabe.Length; persona++) Coloca(persona, []);
    return dueno;
}
// @fin
