import arrow from "../assets/down-arrow.png";

function TicketMeta({ ticket, onClose }) {
  if (!ticket) return null;

  return (
    <div className="w-52 min-w-[208px] flex flex-col bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0">
      {/* Status bar */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-gray-200">
        <div className="flex items-center gap-1">
          <button className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-l hover:bg-blue-700">
            {ticket.status}
          </button>
          <button className="bg-blue-600 text-white text-xs px-1.5 py-1 rounded-r border-l border-blue-500 hover:bg-blue-700">
            <img className="w-2 h-4 invert" src={arrow} alt="arrow" />
          </button>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-sm">✕</button>
      </div>

      <div className="px-3 py-3 space-y-4">
        {/* Priority */}
        <MetaField label="Priority">
          <div className="flex items-center gap-1.5 w-full border border-gray-200 rounded px-2 py-1.5 justify-between cursor-pointer hover:border-gray-300">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              <span className="text-xs text-gray-700">Medium</span>
            </div>
            <span className="text-gray-400 text-xs">
              <img className="w-2 h-4 " src={arrow} alt="arrow" />
            </span>
          </div>
        </MetaField>

        {/* Assigned To */}
        <MetaField label="Assigned To">
          <div className="text-xs text-blue-500 hover:underline cursor-pointer text-right mb-1">Assign to me</div>
          <div className="flex items-center gap-1.5 w-full border border-gray-200 rounded px-2 py-1.5 justify-between cursor-pointer hover:border-gray-300">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full bg-orange-400 flex items-center justify-center text-white text-[9px] font-bold">A</div>
              <span className="text-xs text-gray-700">Allie Harmon</span>
            </div>
            <span className="text-gray-400 text-xs">
              <img className="w-2 h-4 " src={arrow} alt="arrow" />
            </span>
          </div>
        </MetaField>

        {/* Project */}
        <MetaField label="Project">
          <div className="flex items-center gap-1.5 w-full border border-gray-200 rounded px-2 py-1.5 justify-between cursor-pointer hover:border-gray-300">
            <span className="text-xs text-gray-700">{ticket.saveTo || 'General'}</span>
            <span className="text-gray-400 text-xs">
              <img className="w-2 h-4 " src={arrow} alt="arrow" />
            </span>
          </div>
        </MetaField>

        {/* Ticket Type */}
        <MetaField label="Ticket Type">
          <div className="flex items-center gap-1.5 w-full border border-gray-200 rounded px-2 py-1.5 justify-between cursor-pointer hover:border-gray-300">
            <div className="flex items-center gap-1.5">
              <span className="text-gray-500 text-xs">📋</span>
              <span className="text-xs text-gray-700">Task</span>
            </div>
            <span className="text-gray-400 text-xs">
              <img className="w-2 h-4 " src={arrow} alt="arrow" />
            </span>
          </div>
        </MetaField>

        {/* Due Date */}
        <MetaField label="Due Date">
          <div className="flex items-center gap-1.5 w-full border border-gray-200 rounded px-2 py-1.5 justify-between cursor-pointer hover:border-gray-300">
            <div className="flex items-center gap-1.5">
              <span className="text-gray-400 text-xs">📅</span>
              <span className="text-xs text-gray-400">{ticket.expiration || 'mm/dd/yyyy'}</span>
            </div>
            <span className="text-gray-400 text-xs">
              <img className="w-2 h-4 " src={arrow} alt="arrow" />
            </span>
          </div>
        </MetaField>

        {/* Reporter */}
        <MetaField label="Reporter">
          <div className="flex items-center gap-1.5 w-full border border-gray-200 rounded px-2 py-1.5 justify-between cursor-pointer hover:border-gray-300">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full bg-orange-400 flex items-center justify-center text-white text-[9px] font-bold">A</div>
              <span className="text-xs text-gray-700">Allie Harmon</span>
            </div>
            <span className="text-gray-400 text-xs">
              <img className="w-2 h-4 " src={arrow} alt="arrow" />
            </span>
          </div>
        </MetaField>

        {/* Tags */}
        <MetaField label="Tags">
          <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-500 border border-dashed border-gray-300 rounded px-2 py-1">
            Add Tag <span className="text-blue-500 font-bold">+</span>
          </button>
        </MetaField>
      </div>

      {/* Below sections */}
      <div className="border-t border-gray-200 mt-2">
        {['Tasks', 'Collected Fields', 'Linked Tickets', 'History'].map((label) => (
          <button
            key={label}
            className="w-full flex items-center justify-between px-3 py-2.5 text-[10px] font-bold text-gray-500 uppercase tracking-wider border-b border-gray-100 hover:bg-gray-50"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function MetaField({ label, children }) {
  return (
    <div>
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">{label}</p>
      {children}
    </div>
  );
}

export default TicketMeta;
