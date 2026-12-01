use('LojaVirtual_DB');

db.Produtos.insertMany([
  {
    nome: "Mouse Sem Fio",
    categoria: "Perifericos",
    preco: 120.00,
    estoque: 15,
    tags: ["promocao", "perifericos"],
    especificacoes: {
      peso_kg: 0.15,
      garantia_meses: 12
    }
  },
  {
    nome: "Teclado Mecanico",
    categoria: "Perifericos",
    preco: 250.00,
    estoque: 10
  },
  {
    nome: "Monitor 24 Polegadas",
    categoria: "Monitores",
    preco: 850.00,
    estoque: 8,
    tags: ["lancamento"]
  },
  {
    nome: "Headset Gamer",
    categoria: "Audio",
    preco: 320.00,
    estoque: 20,
    especificacoes: {
      peso_kg: 0.35,
      garantia_meses: 24,
      tags: ["gamer"]
    }
  },
  {
    nome: "Webcam HD",
    categoria: "Acessórios",
    preco: 180.00,
    estoque: 12
  }
]);

db.Produtos.find({});

db.Produtos.find({ nome: "Mouse Sem Fio" });

db.Produtos.find({ preco: { $gt: 300 } });