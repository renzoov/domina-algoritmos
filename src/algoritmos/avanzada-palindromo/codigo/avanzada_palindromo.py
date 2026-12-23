# @mostrar
def palindromo(s):
    n = len(s)
    d = [[0] * n for _ in range(n)]                 # d[i][j]: el mejor entre i y j
    for i in range(n - 1, -1, -1):                  # de abajo arriba: lo de dentro ya está
        d[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                d[i][j] = d[i + 1][j - 1] + 2       # los dos extremos sirven
            else:
                d[i][j] = max(d[i + 1][j], d[i][j - 1])     # sobra uno
    return d[0][n - 1]
# @fin

print(palindromo("CARACOL"))
