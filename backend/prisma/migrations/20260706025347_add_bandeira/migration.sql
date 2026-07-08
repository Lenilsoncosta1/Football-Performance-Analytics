-- CreateTable
CREATE TABLE "Partida" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "timeA" TEXT NOT NULL,
    "timeB" TEXT NOT NULL,
    "golsA" INTEGER NOT NULL,
    "golsB" INTEGER NOT NULL,
    "rodada" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Selecao" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "grupo" TEXT NOT NULL,
    "bandeira" TEXT,
    "jogos" INTEGER NOT NULL DEFAULT 0,
    "vitorias" INTEGER NOT NULL DEFAULT 0,
    "empates" INTEGER NOT NULL DEFAULT 0,
    "derrotas" INTEGER NOT NULL DEFAULT 0,
    "golsPro" INTEGER NOT NULL DEFAULT 0,
    "golsContra" INTEGER NOT NULL DEFAULT 0,
    "pontos" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Selecao" ("derrotas", "empates", "golsContra", "golsPro", "grupo", "id", "jogos", "nome", "pontos", "vitorias") SELECT "derrotas", "empates", "golsContra", "golsPro", "grupo", "id", "jogos", "nome", "pontos", "vitorias" FROM "Selecao";
DROP TABLE "Selecao";
ALTER TABLE "new_Selecao" RENAME TO "Selecao";
CREATE UNIQUE INDEX "Selecao_nome_key" ON "Selecao"("nome");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
