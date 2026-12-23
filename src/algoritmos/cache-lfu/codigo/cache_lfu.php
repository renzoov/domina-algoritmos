<?php

// @mostrar
class CacheLFU
{
    private array $valor = [];
    private array $usos = [];
    private array $grupo = []; // usos => llaves, por antigüedad
    private int $menos = 0;    // el menor número de usos

    public function __construct(private int $cabe) {}

    private function usa(int $llave): void // pasa al grupo siguiente
    {
        $u = $this->usos[$llave]++;
        unset($this->grupo[$u][$llave]);
        if (!$this->grupo[$u] && $this->menos === $u) $this->menos++;
        $this->grupo[$u + 1][$llave] = true;
    }

    public function lee(int $llave): int
    {
        if (!isset($this->valor[$llave])) return -1;
        $this->usa($llave);
        return $this->valor[$llave];
    }

    public function guarda(int $llave, int $valor): void
    {
        if (isset($this->valor[$llave])) $this->usa($llave);
        else {
            if (count($this->valor) === $this->cabe) {
                $viejo = array_key_first($this->grupo[$this->menos]); // el más antiguo
                unset($this->grupo[$this->menos][$viejo], $this->valor[$viejo], $this->usos[$viejo]);
            }
            $this->usos[$llave] = $this->menos = 1;
            $this->grupo[1][$llave] = true;
        }
        $this->valor[$llave] = $valor;
    }
}
// @fin

$c = new CacheLFU(2);
$c->guarda(1, 10);
$c->guarda(2, 20);
echo $c->lee(1), "\n";
$c->guarda(3, 30);
echo $c->lee(2), "\n";
echo $c->lee(3), "\n";
$c->guarda(4, 40);
echo $c->lee(1), "\n";
