<?php

// @mostrar
class Aplanador
{
    private array $pila; // cada nivel, y por dónde va

    public function __construct(array $cosas)
    {
        $this->pila = [[$cosas, 0]];
    }

    public function hayMas(): bool // deja arriba un número, si queda alguno
    {
        while ($this->pila) {
            $fin = count($this->pila) - 1;
            [$xs, $i] = $this->pila[$fin];
            if ($i === count($xs)) array_pop($this->pila); // este nivel se ha acabado
            elseif (is_array($xs[$i])) {
                $this->pila[$fin][1]++;
                $this->pila[] = [$xs[$i], 0]; // un nivel más adentro
            } else return true;
        }
        return false;
    }

    public function siguiente(): int
    {
        if (!$this->hayMas()) throw new OutOfBoundsException('no quedan');
        $fin = count($this->pila) - 1;
        return $this->pila[$fin][0][$this->pila[$fin][1]++];
    }
}
// @fin

$it = new Aplanador([1, [2, [3]], [], 4]);
$sale = [];
while ($it->hayMas()) $sale[] = $it->siguiente();
echo implode(' ', $sale), "\n";
