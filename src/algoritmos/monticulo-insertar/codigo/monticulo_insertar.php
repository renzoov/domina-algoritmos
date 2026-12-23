<?php

// @mostrar
class Monticulo
{
    public array $datos = [];

    public function meter(int $x): void
    {
        $this->datos[] = $x; // al final, para no dejar huecos
        $i = count($this->datos) - 1;
        while ($i > 0) {
            $padre = intdiv($i - 1, 2);
            if ($this->datos[$padre] <= $this->datos[$i]) break; // ya está en su sitio
            [$this->datos[$i], $this->datos[$padre]] = [$this->datos[$padre], $this->datos[$i]];
            $i = $padre;
        }
    }
}
// @fin

$m = new Monticulo();
$m->meter(5);
$m->meter(9);
$m->meter(4);
$m->meter(1);
$m->meter(2);
echo implode(' ', $m->datos), "\n";
