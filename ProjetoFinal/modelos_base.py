
class Produto:
    def __init__(self, nome, preco):
        self.__nome = "Produto sem nome"
        self.__preco = 0.0

        self.set_nome(nome)
        self.set_preco(preco)

    def get_nome(self):
        return self.__nome

    def set_nome(self, nome):
        if isinstance(nome, str) and len(nome.strip()) >= 3:
            self.__nome = nome.strip()
        else:
            print("Erro: o nome deve ter pelo menos 3 caracteres.")

    def get_preco(self):
        return self.__preco

    def set_preco(self, preco):
        if (
            isinstance(preco, (int, float))
            and not isinstance(preco, bool)
            and preco >= 0
        ):
            self.__preco = float(preco)
        else:
            print("Erro: o preço deve ser um número não negativo.")


#tESTE 
if __name__ == "__main__":
    print("=== LOJA VIRTUAL: TESTE DA CLASSE PRODUTO ===")

    produto_valido = Produto("Cadeira Gamer", 850.00)
    print(
        f"Produto: {produto_valido.get_nome()} - "
        f"R$ {produto_valido.get_preco():.2f}"
    )

    print("\n--- Teste 1: Preço negativo ---")
    produto_invalido = Produto("Mesa", -150.00)
    print(
        f"Preço protegido: R$ "
        f"{produto_invalido.get_preco():.2f}"
    )

    print("\n--- Teste 2: Nome inválido ---")
    produto_valido.set_nome("AB")
    print(f"Nome protegido: {produto_valido.get_nome()}")

    print("\n--- Teste 3: Alteração válida ---")
    produto_valido.set_preco(799.90)
    print(f"Novo preço: R$ {produto_valido.get_preco():.2f}")
