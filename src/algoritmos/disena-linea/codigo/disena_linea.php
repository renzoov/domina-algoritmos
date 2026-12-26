<?php

// @mostrar
class Red
{
    private int $reloj = 0;
    private array $mensajes = []; // quién -> [[momento, texto]], en orden
    private array $siguen = [];

    public function sigue(string $a, string $b): void
    {
        $this->siguen[$a][$b] = true;
    }

    public function publica(string $quien, string $texto): void
    {
        $this->mensajes[$quien][] = [++$this->reloj, $texto];
    }

    public function linea(string $quien, int $k): array
    {
        $cabezas = new SplMaxHeap(); // [momento, quién, posición]: sale el más nuevo
        foreach (array_keys(($this->siguen[$quien] ?? []) + [$quien => true]) as $x) {
            $xs = $this->mensajes[$x] ?? [];
            if ($xs) $cabezas->insert([end($xs)[0], $x, count($xs) - 1]);
        }
        $sale = [];
        while (count($sale) < $k && !$cabezas->isEmpty()) {
            [, $x, $i] = $cabezas->extract();
            $sale[] = $this->mensajes[$x][$i][1];
            if ($i > 0) $cabezas->insert([$this->mensajes[$x][$i - 1][0], $x, $i - 1]); // el anterior de la misma
        }
        return $sale;
    }
}
// @fin

$r = new Red();
$r->sigue('ana', 'luis');
$r->sigue('ana', 'eva');
foreach ([['luis', 'm1'], ['eva', 'm2'], ['sara', 'm3'], ['luis', 'm4'], ['ana', 'm5']] as [$q, $t]) $r->publica($q, $t);
echo implode(' ', $r->linea('ana', 3)), "\n";
