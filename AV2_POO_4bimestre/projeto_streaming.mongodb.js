//PROJETO AV2 BANCO DE DADOS
use("ProjetoAV2_StreamingDB");

//PREPARACAO - LIMPEZA DAS COLECOES

db.Usuarios.drop();
db.Catalogo.drop();
db.Visualizacoes.drop();

// Criação das três coleções principais.

db.createCollection("Usuarios");
db.createCollection("Catalogo");
db.createCollection("Visualizacoes");



//COLECAO USUARIOS

db.Usuarios.insertOne({
    _id: "USR001",
    nome: "Ana Martins",
    email: "ana@email.com",
    idade: 22,
    plano: "Premium",
    ativo: true,

    preferencias: {
        idioma: "Português",
        qualidade: "4K",
        notificacoes: true
    },

    favoritos: ["FILM001", "FILM003"],

    perfis: [
        {
            nome: "Ana",
            tipo: "Adulto"
        },
        {
            nome: "Lucas",
            tipo: "Infantil"
        }
    ],

    dataCadastro: new Date("2026-01-15")
});


// insertMany()

db.Usuarios.insertMany([
    {
        _id: "USR002",
        nome: "Pedro Costa",
        email: "pedro@email.com",
        idade: 19,
        plano: "Basico",
        ativo: true,

        preferencias: {
            idioma: "Português",
            qualidade: "HD"
        },

        favoritos: ["FILM002"],

        perfis: [
            {
                nome: "Pedro",
                tipo: "Adulto"
            }
        ],

        dataCadastro: new Date("2026-02-10")
    },

    {
        _id: "USR003",
        nome: "Mariana Oliveira",
        email: "mariana@email.com",
        idade: 27,
        plano: "Premium",
        ativo: true,

        preferencias: {
            idioma: "Inglês",
            qualidade: "4K",
            legendas: true
        },

        favoritos: ["FILM001", "FILM004", "FILM005"],

        perfis: [
            {
                nome: "Mariana",
                tipo: "Adulto"
            }
        ],

        dataCadastro: new Date("2026-03-05")
    }
]);

//COLEÇAO CATALOGO
db.Catalogo.insertMany([

    {
        _id: "FILM001",
        titulo: "A Ultima Estrela",
        categoria: "Ficcao Cientifica",
        generos: ["Ficcao Cientifica", "Aventura"],
        anoLancamento: 2024,
        duracaoMinutos: 128,
        classificacaoIndicativa: 12,
        disponivel: true,

        detalhes: {
            diretor: "Carlos Mendes",
            pais: "Brasil",
            idiomaOriginal: "Português"
        },

        elenco: ["Julia Santos", "Pedro Lima"],

        avaliacao: {
            media: 4.8,
            quantidade: 1250
        }
    },

    {
        _id: "FILM002",
        titulo: "Sombras da Cidade",
        categoria: "Drama",
        generos: ["Drama", "Suspense"],
        anoLancamento: 2023,
        duracaoMinutos: 110,
        disponivel: true,

        detalhes: {
            diretor: "Marcos Almeida",
            pais: "Brasil"
        },

        elenco: ["Lucas Ferreira", "Ana Costa"],

        avaliacao: {
            media: 4.2,
            quantidade: 840
        },

        premios: ["Melhor Roteiro"]
    },

    {
        _id: "FILM003",
        titulo: "O Reino Perdido",
        categoria: "Aventura",
        generos: ["Aventura", "Fantasia"],
        anoLancamento: 2025,
        duracaoMinutos: 145,
        classificacaoIndicativa: 10,
        disponivel: true,

        detalhes: {
            diretor: "Fernanda Rocha",
            pais: "Estados Unidos",
            idiomaOriginal: "Inglês"
        },

        elenco: ["Rafael Souza", "Beatriz Lima"],

        avaliacao: {
            media: 4.6,
            quantidade: 2100
        },

        tecnologiaAudio: "Dolby Atmos"
    },

    {
        _id: "FILM004",
        titulo: "Memorias de Inverno",
        categoria: "Romance",
        generos: ["Romance", "Drama"],
        anoLancamento: 2022,
        duracaoMinutos: 98,
        disponivel: true,

        detalhes: {
            diretor: "Isabela Martins",
            pais: "França"
        },

        elenco: ["Clara Mendes", "Joao Pedro"],

        avaliacao: {
            media: 4.0,
            quantidade: 560
        },

        idiomaOriginal: "Francês"
    },

    {
        _id: "FILM005",
        titulo: "Codigo do Futuro",
        categoria: "Ficcao Cientifica",
        generos: ["Ficcao Cientifica", "Acao"],
        anoLancamento: 2026,
        duracaoMinutos: 132,
        classificacaoIndicativa: 14,
        disponivel: true,

        detalhes: {
            diretor: "Roberto Alves",
            pais: "Canadá",
            idiomaOriginal: "Inglês"
        },

        elenco: ["Gabriel Costa", "Laura Silva"],

        avaliacao: {
            media: 4.9,
            quantidade: 3200
        },

        formato: "IMAX"
    }

]);

//COLECAO VISUALIZACOES

db.Visualizacoes.insertMany([

    {
        _id: "VIS001",
        usuarioId: "USR001",
        filmeId: "FILM001",
        filmeTitulo: "A Ultima Estrela",
        genero: "Ficcao Cientifica",
        minutosAssistidos: 128,
        percentualConcluido: 100,
        status: "Concluida",
        dataVisualizacao: new Date("2026-11-20")
    },

    {
        _id: "VIS002",
        usuarioId: "USR002",
        filmeId: "FILM002",
        filmeTitulo: "Sombras da Cidade",
        genero: "Drama",
        minutosAssistidos: 110,
        percentualConcluido: 100,
        status: "Concluida",
        dataVisualizacao: new Date("2026-11-21")
    },

    {
        _id: "VIS003",
        usuarioId: "USR003",
        filmeId: "FILM003",
        filmeTitulo: "O Reino Perdido",
        genero: "Aventura",
        minutosAssistidos: 145,
        percentualConcluido: 100,
        status: "Concluida",
        dataVisualizacao: new Date("2026-11-22")
    },

    {
        _id: "VIS004",
        usuarioId: "USR001",
        filmeId: "FILM005",
        filmeTitulo: "Codigo do Futuro",
        genero: "Ficcao Cientifica",
        minutosAssistidos: 90,
        percentualConcluido: 68,
        status: "Em andamento",
        dataVisualizacao: new Date("2026-11-23")
    },

    {
        _id: "VIS005",
        usuarioId: "USR002",
        filmeId: "FILM004",
        filmeTitulo: "Memorias de Inverno",
        genero: "Romance",
        minutosAssistidos: 98,
        percentualConcluido: 100,
        status: "Concluida",
        dataVisualizacao: new Date("2026-11-24")
    },

    {
        _id: "VIS006",
        usuarioId: "USR003",
        filmeId: "FILM005",
        filmeTitulo: "Codigo do Futuro",
        genero: "Ficcao Cientifica",
        minutosAssistidos: 0,
        percentualConcluido: 0,
        status: "Cancelada",
        dataVisualizacao: new Date("2026-11-25")
    }

]);


//OPERADOR DE COMPARACAO $gt

db.Catalogo.find({
    duracaoMinutos: { $gt: 120 }
});

//OPERADOR DE LISTA $in

db.Catalogo.find({
    categoria: {
        $in: ["Drama", "Aventura"]
    }
});

//PROJECAO NO FIND()

db.Catalogo.find(
    {},
    {
        _id: 0,
        titulo: 1,
        categoria: 1,
        anoLancamento: 1
    }
);

//MANIPULACAO E MANUTENCAO DE DADOS
//updateOne()

db.Usuarios.updateOne(
    { _id: "USR001" },
    {
        $set: {
            plano: "Premium Plus"
        }
    }
);

//updateMany()

db.Catalogo.updateMany(
    { categoria: "Drama" },
    {
        $set: {
            emDestaque: true
        }
    }
);


updateOne()

db.Usuarios.updateOne(
    { _id: "USR001" },
    {
        $push: {
            favoritos: "FILM005"
        }
    }
);


//deleteOne()

db.Visualizacoes.deleteOne({
    _id: "VIS006",
    status: "Cancelada"
});

//RELATORIO DE VISUALIZACOES POR FILME
db.Visualizacoes.aggregate([

    {
        $match: {
            status: "Concluida"
        }
    },

    {
        $group: {
            _id: "$filmeTitulo",

            totalVisualizacoes: {
                $sum: 1
            },

            totalMinutosAssistidos: {
                $sum: "$minutosAssistidos"
            },

            mediaPercentualConcluido: {
                $avg: "$percentualConcluido"
            }
        }
    },

    {
        $sort: {
            totalMinutosAssistidos: -1
        }
    }

]);


//RELATORIO POR CATEGORIA

db.Visualizacoes.aggregate([

    {
        $match: {
            status: "Concluida"
        }
    },

    {
        $group: {
            _id: "$genero",

            quantidadeVisualizacoes: {
                $sum: 1
            },

            mediaMinutosAssistidos: {
                $avg: "$minutosAssistidos"
            }
        }
    },

    {
        $project: {
            _id: 0,
            genero: "$_id",

            totalVisualizacoes: "$quantidadeVisualizacoes",

            mediaMinutosAssistidos: 1
        }
    },

    {
        $sort: {
            totalVisualizacoes: -1
        }
    }

]);