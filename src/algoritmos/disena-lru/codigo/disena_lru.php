<?php

// @mostrar
class CacheLRU
{
    private array $datos = []; // un array de PHP recuerda el orden en que se guardó

    public function __construct(private int $cabe) {}

    public function lee(string $llave): mixed
    {
        if (!array_key_exists($llave, $this->datos)) return null;
        $valor = $this->datos[$llave];
        unset($this->datos[$llave]); // sale y vuelve a entrar: ahora es el más reciente
        return $this->datos[$llave] = $valor;
    }

    public function guarda(string $llave, mixed $valor): void
    {
        unset($this->datos[$llave]);
        $this->datos[$llave] = $valor;
        if (count($this->datos) > $this->cabe) unset($this->datos[array_key_first($this->datos)]); // fuera el más antiguo
    }
}
// @fin

$c = new CacheLRU(2);
$c->guarda('a', 1);
$c->guarda('b', 2);
$c->lee('a');
$c->guarda('c', 3);
echo implode(' ', array_map(fn($k) => $c->lee($k) ?? 'no', ['a', 'b', 'c'])), "\n";
