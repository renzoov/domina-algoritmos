<?php

// @mostrar
const SIGUE = [
    'inicio' => ['signo' => 'signo', 'cifra' => 'numero'],
    'signo' => ['cifra' => 'numero'],
    'numero' => ['cifra' => 'numero'],
];

function tipo(string $c): string
{
    return ctype_digit($c) ? 'cifra' : ($c === '+' || $c === '-' ? 'signo' : 'otro');
}

function acepta(string $texto): bool
{
    $estado = 'inicio';
    foreach (str_split($texto) as $c) {
        $estado = SIGUE[$estado][tipo($c)] ?? null; // una letra, una flecha
        if ($estado === null) return false; // no hay flecha: rechazado
    }
    return $estado === 'numero'; // ¿acaba en un estado final?
}
// @fin

foreach (['-42', '4-2', '-'] as $t) echo acepta($t) ? 'si' : 'no', "\n";
