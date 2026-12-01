#talvez pra testar depois
from modelos_base import Produto


def mostrar_produtos(produtos):
    print("\n===== MINHA LOJA VIRTUAL =====")

    if not produtos:
        print("Nenhum produto cadastrado.")
        return

    for indice, produto in enumerate(produtos, start=1):
        print(
            f"{indice}. {produto.get_nome()} - "
            f"R$ {produto.get_preco():.2f}"
        )


if __name__ == "__main__":
    catalogo = [
        Produto("Cadeira Gamer", 850.00),
        Produto("Teclado Mecanico", 199.90),
        Produto("Mouse Gamer", 89.90),
        Produto("Monitor 24 Polegadas", 799.00),
    ]

    mostrar_produtos(catalogo)
