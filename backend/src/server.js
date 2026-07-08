const express = require("express");
const cors = require("cors");

const selecoesRoutes = require("./routes/selecoes");
const jogadoresRoutes = require("./routes/jogadores");
const app = express();
const partidasRoutes = require("./routes/partidas");
console.log("PartidasRoutes:", partidasRoutes);

app.use("/api/partidas", partidasRoutes);

app.use(cors());
app.use(express.json());
app.use("/api/jogadores", jogadoresRoutes);

app.use("/api/selecoes", selecoesRoutes);

app.get("/", (req, res) => {
res.json({
    message: "World Cup Analytics API"
});
});

app.listen(3000, () => {
console.log("Servidor rodando na porta 3000");
});