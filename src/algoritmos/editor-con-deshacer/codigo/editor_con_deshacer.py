# @mostrar
class Editor:
    def __init__(self):
        self.texto = ""
        self.anteriores = []
        self.siguientes = []

    def escribir(self, algo):
        self.anteriores.append(self.texto)
        self.siguientes.clear()
        self.texto += algo

    def deshacer(self):
        if self.anteriores:
            self.siguientes.append(self.texto)
            self.texto = self.anteriores.pop()

    def rehacer(self):
        if self.siguientes:
            self.anteriores.append(self.texto)
            self.texto = self.siguientes.pop()
# @fin

editor = Editor()
editor.escribir("sol")
editor.escribir(" y mar")
editor.deshacer()
print(editor.texto)
editor.rehacer()
print(editor.texto)
editor.deshacer()
editor.escribir(" y luz")
editor.rehacer()
print(editor.texto)
