Oficina de Laboratório: Aggregation Pipeline no MongoDB
Sobre a atividade

Esta atividade tem como objetivo utilizar o Aggregation Pipeline do MongoDB para realizar análises de dados em uma coleção de vendas.

Foi criado o banco de dados LojaAnalytics_DB, contendo uma coleção chamada Vendas, com informações sobre produtos, categorias, preços, quantidades, status e cidades.

Tecnologias utilizadas
MongoDB
Visual Studio Code
Extensão MongoDB for VS Code
JavaScript
Arquivos do projeto
01_povoamento.mongodb.js: cria o banco de dados e insere os registros de vendas.
02_aggregation.mongodb.js: realiza a agregação dos dados utilizando os estágios $match, $group, $project e $sort.
Funcionamento

O pipeline realiza quatro operações:

$match: filtra apenas as vendas concluídas.
$group: agrupa as vendas por categoria e calcula o faturamento total e a quantidade de itens vendidos.
$project: organiza e renomeia os campos apresentados.
$sort: ordena as categorias pelo faturamento, do maior para o menor.
Objetivo final

Identificar o faturamento total e a quantidade de itens vendidos em cada categoria, considerando apenas as vendas concluídas.