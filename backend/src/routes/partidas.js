const express = require("express");
const router = express.Router();
const { PrismaClient } = require("@prisma/client");
console.log("Rota de partidas carregada!");

const prisma = new PrismaClient();

// Listar partidas

router.get("/", (req, res) => {
res.json({
    status: "ok",
    mensagem: "rota partidas funcionando"
});
});

// Cadastrar partida
router.post("/", async (req, res) => {
try {
    const {
    selecaoCasaId,
    selecaoForaId,
    golsCasa,
    golsFora,
    } = req.body;

    const partida = await prisma.partida.create({
    data: {
        selecaoCasaId,
        selecaoForaId,
        golsCasa,
        golsFora,
    },
    });

    res.json(partida);
} catch (error) {
    console.error(error);
    res.status(500).json(error);
}
});

module.exports = router;