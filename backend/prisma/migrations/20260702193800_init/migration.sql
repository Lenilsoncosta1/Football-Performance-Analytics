-- CreateTable
CREATE TABLE "Selecao" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "grupo" TEXT NOT NULL,
    "jogos" INTEGER NOT NULL,
    "vitorias" INTEGER NOT NULL,
    "empates" INTEGER NOT NULL,
    "derrotas" INTEGER NOT NULL,
    "golsPro" INTEGER NOT NULL,
    "golsContra" INTEGER NOT NULL
);
