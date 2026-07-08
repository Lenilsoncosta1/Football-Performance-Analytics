const express = require("express");
const router = express.Router();

const prisma = require("../database/prisma");

router.get("/", async (req, res) => {
try {
    const selecoes = await prisma.selecao.findMany();
    res.json(selecoes);
} catch (error) {
    res.status(500).json({
    erro: "Erro ao buscar seleções"
    });
}
});

router.post("/seed", async (req, res) => {
try {
    await prisma.selecao.createMany({
    data: [
        {
        nome: "Brasil",
        grupo: "A",
        bandeira: "brasil.png",
        jogos: 0,
        vitorias: 0,
        empates: 0,
        derrotas: 0,
        golsPro: 0,
        golsContra: 0
        },
        {
        nome: "Argentina",
        grupo: "A",
        bandeira: "argentina.png",
        jogos: 0,
        vitorias: 0,
        empates: 0,
        derrotas: 0,
        golsPro: 0,
        golsContra: 0
        },
        {
        nome: "França",
        grupo: "B",
        bandeira: "franca.png",
        jogos: 0,
        vitorias: 0,
        empates: 0,
        derrotas: 0,
        golsPro: 0,
        golsContra: 0
        },
        {
        nome: "Alemanha",
        grupo: "B",
        bandeira: "alemanha.png",
        jogos: 0,
        vitorias: 0,
        empates: 0,
        derrotas: 0,
        golsPro: 0,
        golsContra: 0
        },
        {
        nome: "Espanha",
        grupo: "C",
        bandeira: "espanha.png",
        jogos: 0,
        vitorias: 0,
        empates: 0,
        derrotas: 0,
        golsPro: 0,
        golsContra: 0
        },
        {
        nome: "Inglaterra",
        grupo: "C",
        bandeira: "inglaterra.png",
        jogos: 0,
        vitorias: 0,
        empates: 0,
        derrotas: 0,
        golsPro: 0,
        golsContra: 0
        }
    ]
    });

    res.json({
    mensagem: "Seleções cadastradas com sucesso"
    });
} catch (error) {
    console.error("ERRO COMPLETO:", error);
    res.status(500).json({
    message: error.message
    });
}
});

module.exports = router;