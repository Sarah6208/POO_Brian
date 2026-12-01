
use('LojaAnalytics_DB');

db.Vendas.aggregate([

  // ETAPA 1: $match
  // Filtra somente as vendas concluídas
  {
    $match: {
      status: "Concluido"
    }
  },

  // ETAPA 2: $group
  // Agrupa as vendas por categoria
  {
    $group: {
      _id: "$categoria",

      // Calcula o faturamento (preço x quantidade)
      total_faturamento: {
        $sum: {
          $multiply: ["$preco", "$quantidade"]
        }
      },

      // Soma a quantidade de itens vendidos
      quantidade_itens_vendidos: {
        $sum: "$quantidade"
      }
    }
  },

  // ETAPA 3: $project
  // Organiza e renomeia os campos do resultado
  {
    $project: {
      _id: 0,
      categoria: "$_id",
      total_faturamento: 1,
      quantidade_itens_vendidos: 1
    }
  },

  // ETAPA 4: $sort
  // Ordena do maior faturamento para o menor
  {
    $sort: {
      total_faturamento: -1
    }
  }

]);
