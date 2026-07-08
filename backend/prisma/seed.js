const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.selecao.createMany({
    data: [
      { nome: "Brasil", grupo: "A", pontos: 0, bandeira: "https://flagcdn.com/br.svg" },
      { nome: "Argentina", grupo: "A", pontos: 0, bandeira: "https://flagcdn.com/ar.svg" },
      { nome: "França", grupo: "B", pontos: 0, bandeira: "https://flagcdn.com/fr.svg" },
      { nome: "Alemanha", grupo: "B", pontos: 0, bandeira: "https://flagcdn.com/de.svg" },
      { nome: "Espanha", grupo: "C", pontos: 0, bandeira: "https://flagcdn.com/es.svg" },
      { nome: "Portugal", grupo: "C", pontos: 0, bandeira: "https://flagcdn.com/pt.svg" },
      { nome: "Inglaterra", grupo: "D", pontos: 0, bandeira: "https://flagcdn.com/gb.svg" },
      { nome: "Holanda", grupo: "D", pontos: 0, bandeira: "https://flagcdn.com/nl.svg" },

      { nome: "Itália", grupo: "E", pontos: 0, bandeira: "https://flagcdn.com/it.svg" },
      { nome: "Croácia", grupo: "E", pontos: 0, bandeira: "https://flagcdn.com/hr.svg" },
      { nome: "Bélgica", grupo: "F", pontos: 0, bandeira: "https://flagcdn.com/be.svg" },
      { nome: "Suíça", grupo: "F", pontos: 0, bandeira: "https://flagcdn.com/ch.svg" },

      { nome: "Uruguai", grupo: "G", pontos: 0, bandeira: "https://flagcdn.com/uy.svg" },
      { nome: "Colômbia", grupo: "G", pontos: 0, bandeira: "https://flagcdn.com/co.svg" },
      { nome: "Paraguai", grupo: "H", pontos: 0, bandeira: "https://flagcdn.com/py.svg" },
      { nome: "Equador", grupo: "H", pontos: 0, bandeira: "https://flagcdn.com/ec.svg" },

      { nome: "Estados Unidos", grupo: "I", pontos: 0, bandeira: "https://flagcdn.com/us.svg" },
      { nome: "México", grupo: "I", pontos: 0, bandeira: "https://flagcdn.com/mx.svg" },
      { nome: "Canadá", grupo: "J", pontos: 0, bandeira: "https://flagcdn.com/ca.svg" },
      { nome: "Panamá", grupo: "J", pontos: 0, bandeira: "https://flagcdn.com/pa.svg" },

      { nome: "Senegal", grupo: "K", pontos: 0, bandeira: "https://flagcdn.com/sn.svg" },
      { nome: "Egito", grupo: "K", pontos: 0, bandeira: "https://flagcdn.com/eg.svg" },
      { nome: "Marrocos", grupo: "L", pontos: 0, bandeira: "https://flagcdn.com/ma.svg" },
      { nome: "Argélia", grupo: "L", pontos: 0, bandeira: "https://flagcdn.com/dz.svg" },

      { nome: "Nigéria", grupo: "M", pontos: 0, bandeira: "https://flagcdn.com/ng.svg" },
      { nome: "Gana", grupo: "M", pontos: 0, bandeira: "https://flagcdn.com/gh.svg" },
      { nome: "Costa do Marfim", grupo: "N", pontos: 0, bandeira: "https://flagcdn.com/ci.svg" },
      { nome: "Cabo Verde", grupo: "N", pontos: 0, bandeira: "https://flagcdn.com/cv.svg" },

      { nome: "Japão", grupo: "O", pontos: 0, bandeira: "https://flagcdn.com/jp.svg" },
      { nome: "Coreia do Sul", grupo: "O", pontos: 0, bandeira: "https://flagcdn.com/kr.svg" },
      { nome: "Irã", grupo: "P", pontos: 0, bandeira: "https://flagcdn.com/ir.svg" },
      { nome: "Qatar", grupo: "P", pontos: 0, bandeira: "https://flagcdn.com/qa.svg" },

      { nome: "Arábia Saudita", grupo: "Q", pontos: 0, bandeira: "https://flagcdn.com/sa.svg" },
      { nome: "Austrália", grupo: "Q", pontos: 0, bandeira: "https://flagcdn.com/au.svg" },
      { nome: "Nova Zelândia", grupo: "R", pontos: 0, bandeira: "https://flagcdn.com/nz.svg" },
      { nome: "Tunísia", grupo: "R", pontos: 0, bandeira: "https://flagcdn.com/tn.svg" },

      { nome: "Turquia", grupo: "S", pontos: 0, bandeira: "https://flagcdn.com/tr.svg" },
      { nome: "Escócia", grupo: "S", pontos: 0, bandeira: "https://flagcdn.com/w40/gb-sct.png" },
      { nome: "Noruega", grupo: "T", pontos: 0, bandeira: "https://flagcdn.com/w40/no.svg" },
      { nome: "Suécia", grupo: "T", pontos: 0, bandeira: "https://flagcdn.com/w40/se.svg" },

      { nome: "Áustria", grupo: "U", pontos: 0, bandeira: "https://flagcdn.com/at.svg" },
      { nome: "Haiti", grupo: "U", pontos: 0, bandeira: "https://flagcdn.com/ht.svg" }
    ]
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
  });