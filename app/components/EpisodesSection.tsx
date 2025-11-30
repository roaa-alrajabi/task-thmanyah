import EpisodeItem from "./EpisodeItem";

interface Result {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  collectionName?: string;
}

interface EpisodesSectionProps {
  results: Result[];
  query: string;
}

export default function EpisodesSection({ results, query }: EpisodesSectionProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Top episodes for {query}</h2>
      </div>

      <div className="space-y-2">
        {results.map((item) => (
          <EpisodeItem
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

