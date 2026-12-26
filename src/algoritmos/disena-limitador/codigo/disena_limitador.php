<?php

// @mostrar
class Limitador
{
    private array $cubos = []; // quién -> [fichas, última vez]

    public function __construct(private float $caben, private float $porSegundo) {}

    public function dejaPasar(string $quien, float $ahora): bool
    {
        [$fichas, $antes] = $this->cubos[$quien] ?? [$this->caben, $ahora];
        $fichas = min($this->caben, $fichas + ($ahora - $antes) * $this->porSegundo); // las que han caído desde entonces
        $pasa = $fichas >= 1;
        $this->cubos[$quien] = [$pasa ? $fichas - 1 : $fichas, $ahora]; // pasar gasta una
        return $pasa;
    }
}
// @fin

$l = new Limitador(3, 1);
echo implode(' ', array_map(fn($t) => $l->dejaPasar('ana', $t) ? 'si' : 'no', [0, 0, 0, 0, 1, 1, 5])), "\n";
