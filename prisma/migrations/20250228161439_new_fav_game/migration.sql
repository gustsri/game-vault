/*
  Warnings:

  - You are about to drop the column `gameId` on the `favorite_games` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId,externalGameId]` on the table `favorite_games` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `gameName` to the `favorite_games` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "favorite_games_gameId_idx";

-- AlterTable
ALTER TABLE "favorite_games" DROP COLUMN "gameId",
ADD COLUMN     "gameName" TEXT NOT NULL;

-- CreateIndex
CREATE INDEX "favorite_games_externalGameId_idx" ON "favorite_games"("externalGameId");

-- CreateIndex
CREATE UNIQUE INDEX "favorite_games_userId_externalGameId_key" ON "favorite_games"("userId", "externalGameId");
