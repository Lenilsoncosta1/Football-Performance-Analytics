import { useEffect, useState } from "react";
import axios from "axios";

type Selecao = {
  id: number;
  nome: string;
  grupo: string;
  jogos: number;
  vitorias: number;
  golsPro: number;
};

export default function Home() {
  const [selecoes, setSelecoes] = useState<Selecao[]>([]);

  async function carregarDados() {
    try {
      const res = await axios.get("http://127.0.0.1:4000/api/selecoes");

      console.log("🔥 RESPOSTA API:", res.data);

      if (Array.isArray(res.data)) {
        const ordenado = res.data.sort(
          (a: any, b: any) => b.vitorias - a.vitorias
        );

        setSelecoes(ordenado);
      } else {
        console.log("❌ API não retornou array");
      }
    } catch (error) {
      console.log("❌ ERRO AO BUSCAR API:", error);
    }
  }

  function simularPartida() {
    const times = ["Brasil", "Argentina", "França", "Alemanha", "Portugal", "Espanha"];

    const timeA = times[Math.floor(Math.random() * times.length)];
    let timeB = times[Math.floor(Math.random() * times.length)];

    while (timeB === timeA) {
      timeB = times[Math.floor(Math.random() * times.length)];
    }

    const golsA = Math.floor(Math.random() * 5);
    const golsB = Math.floor(Math.random() * 5);

    fetch("http://127.0.0.1:4000/api/partida", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        timeA,
        timeB,
        golsA,
        golsB,
      }),
    }).then(() => {
      carregarDados(); // 🔥 atualiza sem reload
    });
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>🏆 World Cup Dashboard</h1>

      <button onClick={simularPartida}>
        ⚽ Simular Partida
      </button>

      <table border={1} cellPadding={10} style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Nome</th>
            <th>Grupo</th>
            <th>Jogos</th>
            <th>Vitórias</th>
            <th>Gols</th>
          </tr>
        </thead>

        <tbody>
          {selecoes.length === 0 ? (
            <tr>
              <td colSpan={6}>Carregando dados...</td>
            </tr>
          ) : (
            selecoes.map((s, index) => (
              <tr key={s.id}>
                <td>{index + 1}</td>
                <td>{s.nome}</td>
                <td>{s.grupo}</td>
                <td>{s.jogos}</td>
                <td>{s.vitorias}</td>
                <td>{s.golsPro}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}