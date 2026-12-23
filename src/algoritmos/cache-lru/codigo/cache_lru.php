<?php

// @mostrar
class CacheLRU
{
    // Los arreglos de PHP recuerdan el orden de llegada: al final, lo más reciente
    private array $datos = [];

    public function __construct(private int $cabe) {}

    public function lee(int $llave): int
    {
        if (!isset($this->datos[$llave])) return -1;
        $valor = $this->datos[$llave];
        unset($this->datos[$llave]); // leer también es usar
        return $this->datos[$llave] = $valor; // vuelve a entrar, al final
    }

    public function guarda(int $llave, int $valor): void
    {
        if (isset($this->datos[$llave])) unset($this->datos[$llave]);
        elseif (count($this->datos) === $this->cabe) {
            unset($this->datos[array_key_first($this->datos)]); // el más antiguo
        }
        $this->datos[$llave] = $valor;
    }
}
// @fin

$c = new CacheLRU(2);
$c->guarda(1, 10);
$c->guarda(2, 20);
echo $c->lee(1), "\n";
$c->guarda(3, 30);
echo $c->lee(2), "\n";
echo $c->lee(3), "\n";
