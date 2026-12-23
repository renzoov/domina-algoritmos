<?php

// @mostrar
readonly class Punto
{
    public function __construct(public int $x, public int $y) {}

    // Las llaves de un arreglo son textos o enteros
    public function clave(): string
    {
        return "$this->x,$this->y";
    }
}
// @fin

$tesoros = [new Punto(2, 3)->clave() => 'vacio', new Punto(5, 1)->clave() => 'mapa'];
$tesoros[new Punto(2, 3)->clave()] = 'cofre';
echo $tesoros[new Punto(2, 3)->clave()], "\n", count($tesoros), "\n";
