<?php

// @mostrar
class Monticulo
{
    public function __construct(public array $datos) {} // ya cumple la regla

    public function sacar(): int
    {
        $menor = $this->datos[0];
        $ultimo = array_pop($this->datos);
        if ($this->datos) {
            $this->datos[0] = $ultimo; // el último tapa el hueco
            $this->hundir(0);
        }
        return $menor;
    }

    private function hundir(int $i): void
    {
        $d = &$this->datos;
        $n = count($d);
        while (2 * $i + 1 < $n) {
            $h = 2 * $i + 1;
            if ($h + 1 < $n && $d[$h + 1] < $d[$h]) $h++; // el menor de los dos hijos
            if ($d[$i] <= $d[$h]) break;
            [$d[$i], $d[$h]] = [$d[$h], $d[$i]];
            $i = $h;
        }
    }
}
// @fin

$m = new Monticulo([1, 4, 2, 9, 5, 7, 3]);
echo $m->sacar(), "\n";
echo $m->sacar(), "\n";
echo $m->sacar(), "\n";
echo implode(' ', $m->datos), "\n";
