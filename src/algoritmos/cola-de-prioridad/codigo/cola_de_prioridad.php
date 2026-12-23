<?php

// @mostrar
class ColaDePrioridad
{
    private SplMinHeap $datos;
    private int $turno = 0; // para desempatar por llegada

    public function __construct()
    {
        $this->datos = new SplMinHeap();
    }

    public function meter(string $tarea, int $urgencia): void
    {
        // Los arreglos se comparan elemento a elemento
        $this->datos->insert([$urgencia, $this->turno++, $tarea]);
    }

    public function sacar(): string
    {
        return $this->datos->extract()[2];
    }
}
// @fin

$c = new ColaDePrioridad();
$c->meter('correo', 3);
$c->meter('fuego', 1);
$c->meter('foto', 3);
echo $c->sacar(), "\n";
echo $c->sacar(), "\n";
echo $c->sacar(), "\n";
