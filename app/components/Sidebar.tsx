import { 
  PodbayLogo, 
  HomeIcon, 
  DiscoverIcon, 
  MenuIcon, 
  GridIcon, 
  ClockIcon 
} from "./icons";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-[#141622] border-r border-[#1e2030] p-6 
                      flex flex-col overflow-y-auto flex-shrink-0">
      <div className="mb-8">
        <PodbayLogo />
      </div>

      <nav className="space-y-1">
        <a href="/" className="flex items-center gap-3 py-2 px-3 rounded hover:bg-[#1f2230] transition-colors">
          <HomeIcon />
          Home
        </a>

        <a href="#" className="flex items-center gap-3 py-2 px-3 rounded hover:bg-[#1f2230] transition-colors">
          <DiscoverIcon />
          Discover
        </a>

        <div className="pt-4 mt-4 border-t border-[#1e2030]">
          <p className="text-xs text-gray-400 uppercase mb-2 px-3 font-semibold">YOUR STUFF</p>

          <a href="#" className="flex items-center gap-3 py-2 px-3 rounded hover:bg-[#1f2230] transition-colors">
            <MenuIcon />
            My Queue
          </a>

          <a href="#" className="flex items-center gap-3 py-2 px-3 rounded hover:bg-[#1f2230] transition-colors">
            <GridIcon />
            My Podcasts
          </a>

          <a href="#" className="flex items-center gap-3 py-2 px-3 rounded hover:bg-[#1f2230] transition-colors">
            <ClockIcon />
            Recents
          </a>
        </div>
      </nav>

      <div className="mt-auto pt-6 border-t border-[#1e2030] text-xs text-gray-400">
        <p>Podbay v2.9.6 by Fancy Soups.</p>
        <div className="mt-2 space-y-1">
          <a href="#" className="block hover:text-white transition-colors">About</a>
          <a href="#" className="block hover:text-white transition-colors">All Podcasts</a>
        </div>
      </div>
    </aside>
  );
}

