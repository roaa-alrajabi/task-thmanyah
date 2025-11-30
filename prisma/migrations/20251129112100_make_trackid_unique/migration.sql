/*
  Warnings:

  - Made the column `trackId` on table `SearchResult` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_SearchResult" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "trackId" INTEGER NOT NULL,
    "title" TEXT,
    "artist" TEXT,
    "artwork" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_SearchResult" ("artist", "artwork", "createdAt", "id", "title", "trackId") SELECT "artist", "artwork", "createdAt", "id", "title", "trackId" FROM "SearchResult";
DROP TABLE "SearchResult";
ALTER TABLE "new_SearchResult" RENAME TO "SearchResult";
CREATE UNIQUE INDEX "SearchResult_trackId_key" ON "SearchResult"("trackId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
