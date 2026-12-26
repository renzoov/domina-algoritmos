# @mostrar
def equilibrado(bits):
    primera = {0: -1}                       # el balance 0 está antes de empezar
    balance = mejor = 0
    for i, b in enumerate(bits):
        balance += 1 if b else -1           # uno suma, cero resta
        if balance in primera:
            mejor = max(mejor, i - primera[balance])
        else:
            primera[balance] = i            # solo la primera vez: así sale más largo
    return mejor
# @fin

print(equilibrado([1, 0, 1, 1, 1, 0, 0]))
