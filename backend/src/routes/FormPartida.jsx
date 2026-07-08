import { useState } from "react";
import axios from "axios";

function FormPartida({ selecoes }) {
  const [casa, setCasa] = useState("");
  const [fora, setFora] = useState("");
  const [golsCasa, setGolsCasa] = useState(0);
  const [golsFora, setGolsFora] = useState(0);

  const salvar = async () => {
    await axios.post(
      "http://localhost:3000/api/partidas",
      {
        selecaoCasaId: Number(casa),
        selecaoForaId: Number(fora),
        golsCasa: Number(golsCasa),
        golsFora: Number(golsFora)
      }
    );

    alert("Partida cadastrada!");
  };

  return (
    <div>
      <h2>Nova Partida</h2>

      <select onChange={(e) => setCasa(e.target.value)}>
        <option>Seleção Casa</option>

        {selecoes.map((s) => (
          <option key={s.id} value={s.id}>
            {s.nome}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Gols Casa"
        onChange={(e) => setGolsCasa(e.target.value)}
      />

      <select onChange={(e) => setFora(e.target.value)}>
        <option>Seleção Fora</option>

        {selecoes.map((s) => (
          <option key={s.id} value={s.id}>
            {s.nome}
          </option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Gols Fora"
        onChange={(e) => setGolsFora(e.target.value)}
      />

      <button onClick={salvar}>
        Salvar Partida
      </button>
    </div>
  );
}

export default FormPartida;