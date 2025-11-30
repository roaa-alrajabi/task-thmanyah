import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client/index";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import apiClient from "../../../lib/api";
import path from "path";

// Create a singleton PrismaClient instance with adapter
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  adapter: any;
};

const getPrismaClient = async () => {
  if (globalForPrisma.prisma) {
    return globalForPrisma.prisma;
  }

  const dbPath = path.join(process.cwd(), "prisma", "dev.db");
  const adapterFactory = new PrismaBetterSqlite3({
    url: dbPath,
  });
  
  const adapter = await adapterFactory.connect();

  const prisma = new PrismaClient({
    adapter: adapter as any,
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
    globalForPrisma.adapter = adapter;
  }

  return prisma;
};

export async function GET(req: Request) {
  try {
    const prisma = await getPrismaClient();
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q");

    if (!query) {
      return NextResponse.json(
        { message: "Query parameter 'q' is required" },
        { status: 400 }
      );
    }

    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(
      query
    )}&media=podcast`;
    const response = await apiClient.get(url);
    
    // Handle iTunes API response structure: { resultCount, results: [...] }
    const itunesData = response.data;
    const results = Array.isArray(itunesData.results) ? itunesData.results : [];
    const resultCount = itunesData.resultCount || results.length;

    // Save results to database (only podcasts, not episodes)
    for (const item of results) {
      // Only process items with trackId and kind === "podcast"
      if (!item.trackId || item.kind !== "podcast") continue;

      const trackId = Number(item.trackId);

      try {
        const exists = await prisma.searchResult.findFirst({
          where: { trackId },
        });
        if (!exists) {
          await prisma.searchResult.create({
            data: {
              trackId,
              title: item.trackName || item.collectionName || null,
              artist: item.artistName || null,
              artwork: item.artworkUrl100 || null,
            },
          });
        }
      } catch (dbError: any) {
        // Log database errors but continue processing other items
        console.error("Database error for trackId", trackId, ":", dbError);
      }
    }

    // Return the results in the same format as iTunes API
    return NextResponse.json({ 
      resultCount,
      count: results.length,
      data: results 
    });
  } catch (err: any) {
    console.error("Search API error:", err);
    return NextResponse.json(
      { 
        message: err.message || "Internal server error",
        error: process.env.NODE_ENV === "development" ? err.stack : undefined
      },
      { status: 500 }
    );
  }
}
