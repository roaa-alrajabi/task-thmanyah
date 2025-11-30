import PodcastCard from "./PodcastCard";
import { ChevronLeftIcon, ChevronRightIcon, MenuDotsIcon } from "./icons";

interface Result {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  collectionName?: string;
}

interface PodcastsSectionProps {
  results: Result[];
  query: string;
}

export default function PodcastsSection({ results, query }: PodcastsSectionProps) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">
          Top podcasts for {query}
        </h2>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-[#1b1e2a] rounded transition-colors">
            <ChevronLeftIcon className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-[#1b1e2a] rounded transition-colors">
            <ChevronRightIcon className="w-5 h-5 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-[#1b1e2a] rounded transition-colors">
            <MenuDotsIcon className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
        {results.slice(0, 10).map((item) => (
          <PodcastCard
            key={item.trackId}
            trackId={item.trackId}
            trackName={item.trackName}
            artistName={item.artistName}
            artworkUrl100={item.artworkUrl100}
            collectionName={item.collectionName}
          />
        ))}
      </div>
    </section>
  );
}

