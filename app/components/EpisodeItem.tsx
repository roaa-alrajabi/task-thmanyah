import { MenuDotsIcon } from "./icons";

interface EpisodeItemProps {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
  collectionName?: string;
}

export default function EpisodeItem({
  trackId,
  trackName,
  artistName,
  artworkUrl100,
  collectionName,
}: EpisodeItemProps) {
  return (
    <div className="flex gap-4 p-3 rounded-lg hover:bg-[#161925] transition-colors cursor-pointer group">
      <img
        src={artworkUrl100}
        alt={trackName || ""}
        className="w-16 h-16 object-cover rounded flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold mb-1 truncate group-hover:text-blue-400 transition-colors">
          {trackName || collectionName}
        </h3>
        <p className="text-gray-400 text-sm truncate">
          {artistName}
        </p>
      </div>

      <button className="p-2 hover:bg-[#333] rounded transition-colors opacity-0 group-hover:opacity-100">
        <MenuDotsIcon className="w-5 h-5" />
      </button>
    </div>
  );
}

