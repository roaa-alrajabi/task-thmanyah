"use client";

import { MenuDotsIcon } from "./icons";

interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
}

export default function Header({ query, onQueryChange, onSearch }: HeaderProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  return (
    <header className="bg-[#0d0f19] border-b border-[#1e2030] px-6 py-4 
                      flex items-center gap-4 flex-shrink-0">

      <div className="flex-1 max-w-4xl mx-auto">
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search through over 70 million podcasts and episodes..."
          className="w-full h-11 px-4 rounded-lg bg-[#11121c] text-gray-300 
                     border border-[#2b2d3a] placeholder-gray-500
                     focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-4 flex-shrink-0">
        <button className="px-4 py-1.5 text-blue-400 hover:text-blue-300 transition-colors font-medium">
          Log in
        </button>
        <button className="px-4 py-1.5 bg-[#336a9e] hover:bg-[#3c78b3] text-white rounded-lg transition-colors font-medium">
          Sign up
        </button>
        <button className="p-2 hover:bg-[#1b1e2a] rounded transition-colors">
          <MenuDotsIcon className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    </header>
  );
}

