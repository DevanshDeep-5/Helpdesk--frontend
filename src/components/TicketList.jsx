import box from "../assets/mail-box.png";

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function TicketList({ tickets, loading, selectedId, onSelect }) {
  return (
    <div className="w-72 min-w-[260px] flex flex-col bg-white border-r border-gray-200 overflow-hidden flex-shrink-0">
      {/* Panel header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-200">
        <div className="flex items-center gap-1.5">
          <button className="flex items-center gap-1 text-sm font-semibold text-gray-800 hover:text-gray-600">
          </button>
          <button className="flex items-center gap-1 text-sm font-semibold text-gray-800">
            My Tickets
          </button>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1zM7 12a1 1 0 0 1 1-1h8a1 1 0 0 1 0 2H8a1 1 0 0 1-1-1zM10 20a1 1 0 0 1 1-1h2a1 1 0 0 1 0 2h-2a1 1 0 0 1-1-1z" />
          </svg>
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-gray-200">
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded px-2.5 py-1.5">
          <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search tickets"
            className="bg-transparent text-xs outline-none w-full text-gray-600 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Ticket list */}
      <div className="flex-1 overflow-y-auto">
        {loading && (
          <p className="text-xs text-gray-400 text-center py-8">Loading tickets...</p>
        )}

        {!loading && tickets.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 gap-2">
            <span className="text-3xl opacity-30">
              <img className='w-8 h-8' src={box} alt="letter-box" />
            </span>
            <p className="text-xs text-gray-400">No tickets yet. Click Create to add one.</p>
          </div>
        )}

        {!loading && tickets.map((ticket) => (
          <div
            key={ticket._id}
            onClick={() => onSelect(ticket)}
            className={`px-3 py-2.5 border-b border-gray-100 cursor-pointer transition-colors ${selectedId === ticket._id
              ? 'bg-blue-50 border-l-2 border-l-blue-500'
              : 'hover:bg-gray-50 border-l-2 border-l-transparent'
              }`}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <p className={`text-xs font-medium leading-snug line-clamp-2 ${selectedId === ticket._id ? 'text-gray-900' : 'text-gray-700'
                }`}>
                {ticket.inquiry}
              </p>
              <span className="text-[10px] text-gray-400 flex-shrink-0 mt-0.5">
                {formatDate(ticket.createdAt)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-400 font-mono">
                {ticket._id?.slice(-6)?.toUpperCase() || 'N/A'}
              </span>
              <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${ticket.status === 'Done'
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-600'
                }`}>
                {ticket.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TicketList;
