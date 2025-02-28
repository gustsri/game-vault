/*
  Warnings:

  - Added the required column `externalGameId` to the `favorite_games` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "favorite_games" ADD COLUMN     "externalGameId" INTEGER NOT NULL;
