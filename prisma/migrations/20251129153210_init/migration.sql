-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_SearchResult" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "trackId" INTEGER,
    "title" TEXT,
    "artist" TEXT,
    "artwork" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_SearchResult" ("artist", "artwork", "createdAt", "id", "title", "trackId") SELECT "artist", "artwork", "createdAt", "id", "title", "trackId" FROM "SearchResult";
DROP TABLE "SearchResult";
ALTER TABLE "new_SearchResult" RENAME TO "SearchResult";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
