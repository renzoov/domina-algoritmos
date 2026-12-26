<?php

// @mostrar
function mezcla(string $texto): int // un hash de 31 bits, bien revuelto
{
    $h = 2026;
    foreach (str_split($texto) as $letra) $h = ($h * 48271 + ord($letra)) % 2147483647;
    for ($i = 0; $i < 3; $i++) $h = ($h ^ ($h >> 15)) * 48271 % 2147483647;
    return $h;
}

class CountMin
{
    private const MEZCLAS = [48271, 69621, 16807];
    private array $cuentas;

    public function __construct(private int $ancho)
    {
        $this->cuentas = array_fill(0, count(self::MEZCLAS), array_fill(0, $ancho, 0));
    }

    private function casilla(string $x, int $f): int // cada fila mezcla a su manera
    {
        return mezcla($x) * self::MEZCLAS[$f] % 2147483647 % $this->ancho;
    }

    public function pasa(string $x): void
    {
        foreach (self::MEZCLAS as $f => $_) $this->cuentas[$f][$this->casilla($x, $f)]++;
    }

    public function veces(string $x): int // la que menos se ha mezclado con otros
    {
        return min(array_map(fn($f) => $this->cuentas[$f][$this->casilla($x, $f)], array_keys(self::MEZCLAS)));
    }
}
// @fin

$c = new CountMin(6);
foreach (explode(' ', 'sol sol mar sol luz mar sol pez rio sol flor mar') as $x) $c->pasa($x);
echo implode(' ', array_map(fn($x) => $c->veces($x), ['sol', 'mar', 'luz', 'nube'])), "\n";
