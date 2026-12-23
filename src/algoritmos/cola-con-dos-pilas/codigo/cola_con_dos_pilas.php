<?php

// @mostrar
class Cola
{
    private array $entrada = [];
    private array $salida = [];

    public function meter(mixed $valor): void
    {
        $this->entrada[] = $valor;
    }

    public function sacar(): mixed
    {
        if ($this->salida === []) { // solo si está vacía
            while ($this->entrada !== []) $this->salida[] = array_pop($this->entrada);
        }
        return array_pop($this->salida);
    }
}
// @fin

$cola = new Cola();
foreach ([1, 2, 3] as $n) $cola->meter($n);
echo $cola->sacar(), "\n";
$cola->meter(4);
for ($i = 0; $i < 3; $i++) echo $cola->sacar(), "\n";
