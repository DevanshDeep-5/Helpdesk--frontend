const sections = [
  {
    title: 'Ticket Views',
    items: [
      { label: 'My Tickets',   count: 9,     id: 'my-tickets' },
      { label: 'Past Due',     count: 4,     id: 'past-due' },
      { label: 'High Priority',count: 11,    id: 'high-priority' },
      { label: 'Unassigned',   count: 98,    id: 'unassigned' },
      { label: 'All Tickets',  count: 2192,  id: 'all-tickets' },
    ],
  },
];

const bottomItems = [
  { label: 'Live Chats', icon: '💬', id: 'live-chats' },
  { label: 'Boards',     icon: '📋', id: 'boards' },
];

function Sidebar({ activeItem, onItemClick }) {
  return (
    <aside className="w-44 min-w-[176px] bg-[#1a2744] text-white flex flex-col overflow-y-auto flex-shrink-0">
      {sections.map((section) => (
        <div key={section.title} className="mt-3">
          <div className="flex items-center gap-1 px-3 mb-1">
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              {section.title}
            </span>
          </div>
          {section.items.map((item) => (
            <button
              key={item.id}
              onClick={() => onItemClick(item.id)}
              className={`w-full flex items-center justify-between px-3 py-1.5 text-xs transition-colors ${
                activeItem === item.id
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-gray-300 hover:bg-white/10'
              }`}
            >
              <span>{item.label}</span>
              {item.count !== null && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  activeItem === item.id ? 'bg-white/20 text-white' : 'text-gray-400'
                }`}>
                  {item.count.toLocaleString()}
                </span>
              )}
            </button>
          ))}
        </div>
      ))}

      <div className="mt-4 border-t border-white/10 pt-2">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onItemClick(item.id)}
            className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors ${
              activeItem === item.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:bg-white/10'
            }`}
          >
            <span className="text-sm">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
