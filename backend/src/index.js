require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

console.log("🔥 API INICIANDO...");

/* =========================
   ⚽ SIMULAÇÃO DE JOGOS
========================= */

function simularJogo(timeA, timeB) {
  const baseA = Math.random() * 3 + (timeA.pontos * 0.05);
  const baseB = Math.random() * 3 + (timeB.pontos * 0.05);

  const diff = baseA - baseB;

  if (diff > 0.5) return "A";
  if (diff < -0.5) return "B";
  return "E";
}

/* =========================
   📊 SIMULAR GRUPO
========================= */

async function simularGrupo(times) {
  const tabela = {};

  times.forEach(t => {
    tabela[t.nome] = {
      pontos: 0,
      gols: 0
    };
  });

  for (let i = 0; i < times.length; i++) {
    for (let j = i + 1; j < times.length; j++) {

      const A = times[i];
      const B = times[j];

      const resultado = simularJogo(A, B);

      if (resultado === "A") tabela[A.nome].pontos += 3;
      else if (resultado === "B") tabela[B.nome].pontos += 3;
      else {
        tabela[A.nome].pontos += 1;
        tabela[B.nome].pontos += 1;
      }
    }
  }

  return tabela;
}

/* =========================
   🏁 CLASSIFICAÇÃO
========================= */

function classificarGrupo(tabela) {
  return Object.entries(tabela)
    .sort((a, b) => {
      if (b[1].pontos !== a[1].pontos)
        return b[1].pontos - a[1].pontos;

      return b[1].gols - a[1].gols;
    })
    .slice(0, 2)
    .map(t => t[0]);
}

/* =========================
   🌍 SIMULAR FASE DE GRUPOS
========================= */

async function simularFaseDeGrupos(grupos) {
  const classificados = [];

  for (const grupo of Object.values(grupos)) {
    const tabela = await simularGrupo(grupo);
    const top2 = classificarGrupo(tabela);

    classificados.push(...top2);
  }

  return classificados;
}

/* =========================
   🔥 ROTAS BÁSICAS
========================= */

app.get("/", (req, res) => {
  res.send("API OK 🚀 Copa 2026 Simulator");
});

/* =========================
   📋 LISTAR SELEÇÕES
========================= */

app.get("/api/selecoes", async (req, res) => {
  try {
    const data = await prisma.selecao.findMany();
    res.json(data);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* =========================
   🌍 AGRUPAR TIMES
========================= */

app.get("/api/grupos", async (req, res) => {
  try {
    const selecoes = await prisma.selecao.findMany();

    const grupos = {};

    selecoes.forEach((s) => {
      if (!grupos[s.grupo]) grupos[s.grupo] = [];
      grupos[s.grupo].push(s);
    });

    res.json(grupos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* =========================
   🏆 SIMULAR GRUPOS
========================= */

app.post("/api/simular-grupos", async (req, res) => {
  try {
    const selecoes = await prisma.selecao.findMany();

    const grupos = {};

    selecoes.forEach((s) => {
      if (!grupos[s.grupo]) grupos[s.grupo] = [];
      grupos[s.grupo].push(s);
    });

    const classificados = await simularFaseDeGrupos(grupos);

    res.json({
      ok: true,
      classificados
    });

  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* =========================
   📊 RANKING REAL
========================= */

app.get("/api/ranking", async (req, res) => {
  try {
    const ranking = await prisma.selecao.findMany();

    const ordenado = ranking.sort((a, b) => {
      const pontos = b.pontos - a.pontos;
      if (pontos !== 0) return pontos;

      const saldoA = a.golsPro - a.golsContra;
      const saldoB = b.golsPro - b.golsContra;

      if (saldoB !== saldoA) return saldoB - saldoA;

      return b.golsPro - a.golsPro;
    });

    res.json(ordenado);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* =========================
   ⚽ REGISTRAR PARTIDA REAL
========================= */

app.post("/api/partida", async (req, res) => {
  try {
    const { timeA, timeB, golsA, golsB } = req.body;

    const a = await prisma.selecao.findFirst({ where: { nome: timeA } });
    const b = await prisma.selecao.findFirst({ where: { nome: timeB } });

    if (!a || !b) {
      return res.status(404).json({ erro: "Seleção não encontrada" });
    }

    let pontosA = a.pontos;
    let pontosB = b.pontos;

    let vitoriasA = a.vitorias;
    let vitoriasB = b.vitorias;

    let empatesA = a.empates;
    let empatesB = b.empates;

    let derrotasA = a.derrotas;
    let derrotasB = b.derrotas;

    if (golsA > golsB) {
      pontosA += 3;
      vitoriasA += 1;
      derrotasB += 1;
    } else if (golsB > golsA) {
      pontosB += 3;
      vitoriasB += 1;
      derrotasA += 1;
    } else {
      pontosA += 1;
      pontosB += 1;

      empatesA += 1;
      empatesB += 1;
    }

    await prisma.selecao.update({
      where: { id: a.id },
      data: {
        jogos: a.jogos + 1,
        golsPro: a.golsPro + golsA,
        golsContra: a.golsContra + golsB,
        pontos: pontosA,
        vitorias: vitoriasA,
        empates: empatesA,
        derrotas: derrotasA,
      },
    });

    await prisma.selecao.update({
      where: { id: b.id },
      data: {
        jogos: b.jogos + 1,
        golsPro: b.golsPro + golsB,
        golsContra: b.golsContra + golsA,
        pontos: pontosB,
        vitorias: vitoriasB,
        empates: empatesB,
        derrotas: derrotasB,
      },
    });

    await prisma.partida.create({
      data: {
        timeA,
        timeB,
        golsA,
        golsB,
        rodada: "Fase de Grupos",
      },
    });

    res.json({
      ok: true,
      mensagem: "Partida registrada com sucesso"
    });

  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* =========================
   ⚽ HISTÓRICO DE PARTIDAS
========================= */

app.get("/api/partidas", async (req, res) => {
  try {
    const partidas = await prisma.partida.findMany({
      orderBy: { createdAt: "desc" }
    });

    res.json(partidas);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

/* =========================
   🌐 API EXTERNA (TESTE)
========================= */

app.get("/api/test-football", async (req, res) => {
  try {
    console.log("API KEY:", process.env.API_FOOTBALL_KEY);

    const response = await axios.get(
      "https://v3.football.api-sports.io/teams?search=Brazil",
      {
        headers: {
          "x-apisports-key": process.env.API_FOOTBALL_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({
      erro: error.response?.data || error.message,
    });
  }
});

/* =========================
  🚀 START SERVER
========================= */

app.listen(3000, () => {
  console.log("🚀 Rodando em http://127.0.0.1:3000");
});