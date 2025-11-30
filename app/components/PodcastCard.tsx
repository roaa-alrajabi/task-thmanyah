interface PodcastCardProps {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  collectionName?: string;
}

export default function PodcastCard({
  trackId,
  trackName,
  artistName,
  artworkUrl100,
  collectionName,
}: PodcastCardProps) {
  return (
    <div className="flex-shrink-0 w-48 cursor-pointer hover:opacity-80 transition-opacity group">
      <img
        src={artworkUrl100}
        alt={trackName || ""}
        className="w-full h-48 object-cover rounded-lg mb-2"
      />
      <h3 className="font-semibold text-sm mb-1 truncate group-hover:text-blue-400 transition-colors">
        {trackName || collectionName}
      </h3>
      <p className="text-gray-400 text-xs truncate">
        {artistName}
      </p>
    </div>
  );
}

