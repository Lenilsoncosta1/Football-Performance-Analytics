const express = require("express");
const router = express.Router();

const prisma = require("../database/prisma");

router.get("/", async (req, res) => {
try {
    const jogadores = await prisma.jogador.findMany({
    orderBy: {
        gols: "desc",
    },
    });

    res.json(jogadores);
} catch (error) {
    console.error(error);

    res.status(500).json({
    erro: "Erro ao buscar jogadores",
    });
}
});

module.exports = router;