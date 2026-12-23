<?php

// @mostrar
const LIBRE = -1; // las llaves son 0 o más
const BORRADA = -2;

class Conjunto
{
    private array $datos;

    public function __construct(private int $casillas)
    {
        $this->datos = array_fill(0, $casillas, LIBRE);
    }

    public function buscar(int $llave): int
    {
        for ($i = 0; $i < $this->casillas; $i++) {
            $c = ($llave + $i) % $this->casillas;
            if ($this->datos[$c] === $llave) return $c;
            if ($this->datos[$c] === LIBRE) return -1; // aquí se corta el camino
        }
        return -1;
    }

    public function meter(int $llave): bool
    {
        if ($this->buscar($llave) >= 0) return true;
        for ($i = 0; $i < $this->casillas; $i++) {
            $c = ($llave + $i) % $this->casillas;
            if ($this->datos[$c] < 0) { // libre o borrada
                $this->datos[$c] = $llave;
                return true;
            }
        }
        return false; // está llena
    }

    public function borrar(int $llave): void
    {
        $c = $this->buscar($llave);
        if ($c >= 0) $this->datos[$c] = BORRADA;
    }
}
// @fin

$tabla = new Conjunto(7);
foreach ([10, 17, 4] as $n) $tabla->meter($n);
$tabla->borrar(17);
echo $tabla->buscar(4) >= 0 ? 'si' : 'no', "\n";
echo $tabla->buscar(17) >= 0 ? 'si' : 'no', "\n";
