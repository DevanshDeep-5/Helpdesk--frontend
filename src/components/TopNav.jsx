import arrow from "../assets/down-arrow.png"

function TopNav({ onCreateClick }) {
  return (
    <nav className="flex items-center justify-between h-12 px-4 bg-[#1a2744] text-white flex-shrink-0">
      {/* Left: Logo + Brand */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-sm">
          C
        </div>
        <span className="text-sm font-semibold tracking-wide">Helpdesk</span>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-sm mx-6">
        <div className="flex items-center bg-[#243058] rounded px-3 py-1.5 gap-2">
          <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search Capacity..."
            className="bg-transparent text-xs text-gray-300 placeholder-gray-500 outline-none w-full"
          />
        </div>
      </div>

      {/* Right: Create + icons */}
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          <button
            onClick={onCreateClick}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-1.5 rounded-l transition-colors"
          >
            Create
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 border-l border-blue-500 text-white px-2 py-1.5 rounded-r transition-colors text-xs">
            <img className="w-2 h-4 invert" src={arrow} alt="arrow" />
          </button>
        </div>
        <button className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/10 text-gray-300 text-sm transition-colors">?</button>
        <button className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/10 text-gray-300 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 14a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7z" />
          </svg>
        </button>
        <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
          A
        </div>
      </div>
    </nav>
  );
}

export default TopNav;
