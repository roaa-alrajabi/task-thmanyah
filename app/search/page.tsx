"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import apiClient from "../../lib/api-client";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import PodcastsSection from "../components/PodcastsSection";
import EpisodesSection from "../components/EpisodesSection";

interface Result {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  collectionName?: string;
  kind?: string;
  wrapperType?: string;
}

export default function SearchPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialQuery) {
      handleSearch(initialQuery);
    }
  }, [initialQuery]);

  const handleSearch = async (q: string = query) => {
    if (!q) return;
    setLoading(true);
    setError(null);

    try {
      const res = await apiClient.get(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.data || []);
      router.push(`/search?q=${encodeURIComponent(q)}`, { scroll: false });
    } catch (err: any) {
      setError(err.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#0d0f19] text-white overflow-hidden">
      {/* Sidebar - Full height on the left */}
      <Sidebar />

      {/* Right side: Header + Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header 
          query={query} 
          onQueryChange={setQuery} 
          onSearch={() => handleSearch()} 
        />

        <main className="flex-1 overflow-y-auto bg-[#0d0f19]">
          <div className="p-8">
            {loading && (
              <div className="text-center py-12">
                <p className="text-gray-400">Loading...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-900/20 border border-red-700 text-red-400 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            {!loading && results.length > 0 && (
              <>
                <PodcastsSection results={results} query={initialQuery} />
                <EpisodesSection results={results} query={initialQuery} />
              </>
            )}

            {!loading && !error && results.length === 0 && initialQuery && (
              <div className="text-center py-12">
                <p className="text-gray-400">No results found for "{initialQuery}"</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
