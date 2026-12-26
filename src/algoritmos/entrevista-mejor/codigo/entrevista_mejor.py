# @mostrar
def seguidos(xs):
    hay = set(xs)                   # mirar si está: O(1)
    mejor = 0
    for x in hay:
        if x - 1 in hay:
            continue                # no es un comienzo: ya se contará desde antes
        largo = 1
        while x + largo in hay:
            largo += 1
        mejor = max(mejor, largo)
    return mejor
# @fin

print(seguidos([8, 3, 20, 5, 4, 6]))
