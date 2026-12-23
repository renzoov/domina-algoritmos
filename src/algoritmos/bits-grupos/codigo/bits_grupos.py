# @mostrar
def grupos(cosas):
    todos = []
    for g in range(1 << len(cosas)):                # de 0 a 2^n - 1
        dentro = [c for k, c in enumerate(cosas) if g >> k & 1]
        todos.append("+".join(dentro) or "nada")
    return todos
# @fin

xs = ["pan", "uva", "sal"]
print(*grupos(xs))
