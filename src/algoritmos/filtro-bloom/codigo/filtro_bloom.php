<?php

// @mostrar
class FiltroBloom
{
    private array $bits;

    public function __construct(private int $m)
    {
        $this->bits = array_fill(0, $m, false);
    }

    private function casillas(string $s): array
    {
        return array_map(function ($k) use ($s) { // tres funciones hash
            $h = 0;
            foreach (str_split($s) as $letra) $h = ($h * $k + ord($letra)) % 1_000_003;
            return $h % $this->m;
        }, [31, 37, 41]);
    }

    public function agrega(string $s): void
    {
        foreach ($this->casillas($s) as $i) $this->bits[$i] = true;
    }

    public function quiza(string $s): bool // false es seguro; true, solo quizá
    {
        return array_all($this->casillas($s), fn($i) => $this->bits[$i]);
    }
}
// @fin

$f = new FiltroBloom(16);
$f->agrega('sol');
$f->agrega('mar');
echo $f->quiza('sol') ? 'si' : 'no', "\n";
echo $f->quiza('luz') ? 'si' : 'no', "\n";
echo $f->quiza('rio') ? 'si' : 'no', "\n";
