import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Selecao {
  id: number;
  nome: string;
  grupo: string;
  bandeiras: string;
  pontos: number;
  jogos: number;
  vitorias: number;
  golsPro?: number;
  golsContra?: number;
}

function App() {
  const [ranking, setRanking] = useState<Selecao[]>([]);
  const [grupos, setGrupos] = useState<any>({});
  const [timeA, setTimeA] = useState("");
  const [timeB, setTimeB] = useState("");
  const [golsA, setGolsA] = useState(0);
  const [golsB, setGolsB] = useState(0);
const [partidas, setPartidas] = useState([]);


  useEffect(() => {
    fetch("http://localhost:3000/api/ranking")
      .then((res) => res.json())
      .then((data) => setRanking(data))
      .catch((err) => console.error(err));

      fetch("http://localhost:3000/api/partidas")
  .then((res) => res.json())
  .then((data) => setPartidas(data))
  .catch((err) => console.error(err));
  }, []);

  const lider = ranking[0];

  const totalGols = ranking.reduce(
    (acc, item) => acc + (item.golsPro || 0),
    0
  );

  const mediaPontos =
    ranking.length > 0
      ? (
          ranking.reduce((acc, item) => acc + item.pontos, 0) /
          ranking.length
        ).toFixed(1)
      : 0;

      const flags: Record<string, string> = {
  Brasil: "https://flagcdn.com/w40/br.png",
  Argentina: "https://flagcdn.com/w40/ar.png",
  França: "https://flagcdn.com/w40/fr.png",
  Alemanha: "https://flagcdn.com/w40/de.png",
  Espanha: "https://flagcdn.com/w40/es.png",
  Portugal: "https://flagcdn.com/w40/pt.png",
  Inglaterra: "https://flagcdn.com/w40/gb.png",
  Holanda: "https://flagcdn.com/w40/nl.png",
  Bélgica: "https://flagcdn.com/w40/be.png",
  Uruguai: "https://flagcdn.com/w40/uy.png",
  Croácia: "https://flagcdn.com/w40/hr.png",
  México: "https://flagcdn.com/w40/mx.png",
  "Estados Unidos": "https://flagcdn.com/w40/us.png",
  Japão: "https://flagcdn.com/w40/jp.png",
  "Coreia do Sul": "https://flagcdn.com/w40/kr.png",
  Senegal: "https://flagcdn.com/w40/sn.png",
  Irã: "https://flagcdn.com/w40/ir.png",
  Marrocos: "https://flagcdn.com/w40/ma.png",
  Suíça: "https://flagcdn.com/w40/ch.png",
  Dinamarca: "https://flagcdn.com/w40/dk.png",
  Canadá: "https://flagcdn.com/w40/ca.png",
  Austrália: "https://flagcdn.com/w40/au.png",
  "Arábia Saudita": "https://flagcdn.com/w40/sa.png",
  Gana: "https://flagcdn.com/w40/gh.png",
  Tunísia: "https://flagcdn.com/w40/tn.png",
  Equador: "https://flagcdn.com/w40/ec.png",
     "Itália": "https://flagcdn.com/w40/it.png",
"Colômbia": "https://flagcdn.com/w40/co.png",
"Paraguai": "https://flagcdn.com/w40/py.png",
"Panamá": "https://flagcdn.com/w40/pa.png",
"Egito": "https://flagcdn.com/w40/eg.png",
"Argélia": "https://flagcdn.com/w40/dz.png",
"Nigéria": "https://flagcdn.com/w40/ng.png",
"Costa do Marfim": "https://flagcdn.com/w40/ci.png",
"Cabo Verde": "https://flagcdn.com/w40/cv.png",
"Qatar": "https://flagcdn.com/w40/qa.png",
"Nova Zelândia": "https://flagcdn.com/w40/nz.png",
"Turquia": "https://flagcdn.com/w40/tr.png",
"Noruega": "https://flagcdn.com/w40/no.png",
"Suécia": "https://flagcdn.com/w40/se.png",
"Áustria": "https://flagcdn.com/w40/at.png",
"Haiti": "https://flagcdn.com/w40/ht.png",
"Escócia": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Flag_of_Scotland.svg/40px-Flag_of_Scotland.svg.png",
};

  const cardStyle = {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center" as const,
  };

      const registrarPartida = async () => {
  try {
    await fetch("http://localhost:3000/api/partida", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timeA,
        timeB,
        golsA: Number(golsA),
        golsB: Number(golsB),
      }),
    });

    alert("Partida registrada!");

    window.location.reload();
  } catch (error) {
    console.error(error);
  }
};
const performance = ranking.map((time) => ({
  ...time,
  score:
    time.pontos * 5 +
    time.vitorias * 3 +
    ((time.golsPro || 0) - (time.golsContra || 0)) * 2,
}));
performance.sort((a, b) => b.score - a.score);

const top3 = performance.slice(0, 3);

const totalScore = performance.reduce(
  (acc, t) => acc + t.score,
  0
);
const simularCopa = async () => {
  try {
    for (let i = 0; i < 50; i++) {
      const a =
        ranking[Math.floor(Math.random() * ranking.length)];

      let b =
        ranking[Math.floor(Math.random() * ranking.length)];

      while (a.id === b.id) {
        b =
          ranking[Math.floor(Math.random() * ranking.length)];
      }

      await fetch("http://localhost:3000/api/partida", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          timeA: a.nome,
          timeB: b.nome,
          golsA: Math.floor(Math.random() * 5),
          golsB: Math.floor(Math.random() * 5),
        }),
      });
    }

    alert("🏆 Copa simulada com sucesso!");

    window.location.reload();
  } catch (error) {
    console.error(error);
  }
};

return (
  <>
    <button
      onClick={simularCopa}
      style={{
        marginLeft: "10px",
        background: "#16a34a",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      🚀 Simular Torneio
    </button>

    <div className="content">
    <h1>🏆 Football Performance Analytics</h1>

<div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
    flexWrap: "wrap",
  }}
>
    <div className="cards">
      <div className="card">
        <h3>🏆 Líder</h3>
        <h2>{lider?.nome || "-"}</h2>
        <p>{lider?.pontos || 0} pts</p>
      </div>

      <div className="card">
        <h3>⚽ Gols</h3>
        <h2>{totalGols}</h2>
      </div>

      <div className="card">
        <h3>🌎 Seleções</h3>
        <h2>{ranking.length}</h2>
      </div>

      <div className="card">
        <h3>📈 Média</h3>
        <h2>{mediaPontos}</h2>
      </div>
    </div>

    <div className="chart-container">
      <h2>⚽ Simulador de Partidas</h2>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <select value={timeA} onChange={(e) => setTimeA(e.target.value)}>
          <option value="">Selecione Time A</option>

          {ranking.map((time) => (
            <option key={time.id} value={time.nome}>
              {time.nome}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={golsA}
          onChange={(e) => setGolsA(Number(e.target.value))}
        />

        <select value={timeB} onChange={(e) => setTimeB(e.target.value)}>
          <option value="">Selecione Time B</option>

          {ranking.map((time) => (
            <option key={time.id} value={time.nome}>
              {time.nome}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={golsB}
          onChange={(e) => setGolsB(Number(e.target.value))}
        />

        <button onClick={registrarPartida}>
          Registrar
        </button>
      </div>
    </div>

    <div className="chart-container">
      <h2>📊 Ranking por Pontos</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={ranking}>
          <XAxis dataKey="nome" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="pontos" />
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div className="table-container">
      <h2>🏅 Classificação Geral</h2>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Seleção</th>
            <th>Grupo</th>
            <th>Pontos</th>
            <th>Jogos</th>
            <th>Vitórias</th>
          </tr>
        </thead>

        <tbody>
          {ranking.map((time, index) => (
            <tr key={time.id}>
              <td>{index + 1}</td>

              <td>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                <img
  src={flags[time.nome] || time.bandeiras}
  width={30}
  height={20}
/>
<span>{time.nome}</span>

                  
                </div>
              </td>

              <td>{time.grupo}</td>
              <td>{time.pontos}</td>
              <td>{time.jogos}</td>
              <td>{time.vitorias}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="table-container">
      <h2>🌎 Classificação por Grupos</h2>

      {Object.entries(
        ranking.reduce((acc, time) => {
          if (!acc[time.grupo]) acc[time.grupo] = [];
          acc[time.grupo].push(time);
          return acc;
        }, {} as Record<string, Selecao[]>)
      ).map(([grupo, times]) => (
        <div key={grupo} style={{ marginBottom: "20px" }}>
          <h3>Grupo {grupo}</h3>

          <table>
            <thead>
              <tr>
                <th>Seleção</th>
                <th>Pontos</th>
                <th>Jogos</th>
              </tr>
            </thead>

            <tbody>
              {times.map((time) => (
                <tr key={time.id}>
                  <td>{time.nome}</td>
                  <td>{time.pontos}</td>
                  <td>{time.jogos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>

    <div className="chart-container">
      <h2>🏆 Preditor de Campeão</h2>

      {top3.map((time, index) => (
        <div
          key={time.id}
          style={{
            padding: "12px",
            marginBottom: "10px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <strong>
            {index + 1}º {time.nome}
          </strong>

          {" - "}

          {((time.score / totalScore) * 100).toFixed(1)}%
        </div>
      ))}
    </div>

    <div className="chart-container">
      <h2>📊 Insights Automáticos</h2>

      <ul style={{ lineHeight: "2" }}>
        <li>
          🏆 Melhor campanha:
          {" "}
          <strong>{performance[0]?.nome}</strong>
        </li>

        <li>
          ⚽ Melhor ataque:
          {" "}
          <strong>
            {
              [...ranking].sort(
                (a, b) =>
                  (b.golsPro || 0) -
                  (a.golsPro || 0)
              )[0]?.nome
            }
          </strong>
        </li>

        <li>
          🛡️ Melhor defesa:
          {" "}
          <strong>
            {
              [...ranking].sort(
                (a, b) =>
                  (a.golsContra || 0) -
                  (b.golsContra || 0)
              )[0]?.nome
            }
          </strong>
        </li>

        <li>
          📈 Mais vitórias:
          {" "}
          <strong>
            {
              [...ranking].sort(
                (a, b) =>
                  b.vitorias - a.vitorias
              )[0]?.nome
            }
          </strong>
        </li>
      </ul>
    </div>

    <div className="table-container" style={{ marginTop: "30px" }}>
      <h2>📜 Histórico de Partidas</h2>

      <table>
        <thead>
          <tr>
            <th>Seleção A</th>
            <th>Resultado</th>
            <th>Seleção B</th>
            <th>Rodada</th>
          </tr>
        </thead>

        <tbody>
          {partidas.map((p: any) => (
            <tr key={p.id}>
              <td>{p.timeA}</td>

              <td>
                {p.golsA} x {p.golsB}
              </td>

              <td>{p.timeB}</td>

              <td>{p.rodada}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
    </div>
  </>
  );
}

export default App;