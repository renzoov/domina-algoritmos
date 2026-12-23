<?php

// @mostrar
function enBits(int $x): string // en 8 bits
{
    return sprintf('%08b', $x & 0xFF); // & 0xFF: solo los 8 últimos
}

function conSigno(int $byte): int // de 0 a 255 → de -128 a 127
{
    return $byte & 0x80 ? $byte - 256 : $byte;
}
// @fin

echo enBits(-5), "\n";
echo conSigno(251), "\n";
