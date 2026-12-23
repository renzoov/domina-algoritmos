<?php

// @mostrar
class Tabla
{
    private array $listas;

    public function __construct(private int $casillas)
    {
        $this->listas = array_fill(0, $casillas, []);
    }

    public function poner(int $llave, string $valor): void
    {
        $c = $llave % $this->casillas;
        foreach ($this->listas[$c] as $i => [$k]) {
            if ($k === $llave) {
                $this->listas[$c][$i][1] = $valor; // ya estaba: cambia el valor
                return;
            }
        }
        $this->listas[$c][] = [$llave, $valor];
    }

    public function buscar(int $llave): ?string
    {
        foreach ($this->listas[$llave % $this->casillas] as [$k, $valor]) {
            if ($k === $llave) return $valor;
        }
        return null;
    }

    public function borrar(int $llave): void
    {
        $c = $llave % $this->casillas;
        $this->listas[$c] = array_filter($this->listas[$c], fn($par) => $par[0] !== $llave);
    }
}
// @fin

$tabla = new Tabla(5);
$tabla->poner(12, 'sol');
$tabla->poner(22, 'mar');
$tabla->poner(7, 'luz');
echo $tabla->buscar(22), "\n";
$tabla->borrar(22);
echo $tabla->buscar(7), "\n";
$tabla->poner(7, 'pez');
echo $tabla->buscar(7), "\n";
