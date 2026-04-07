import { useState } from 'react';
import box from "../assets/mail-box.png";

function formatDateTime(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function TicketDetail({ ticket }) {
  const [activeTab, setActiveTab] = useState('public');

  if (!ticket) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 bg-white text-gray-400">
        <span className="text-5xl opacity-20">
          <img className='w-20 h-20' src={box} alt="letter-box" />
        </span>
        <p className="text-sm">Select a ticket to view details</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      {/* Detail Header */}
      <div className="px-5 pt-4 pb-3 border-b border-gray-200">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-base font-semibold text-gray-900 leading-snug mb-1">
              {ticket.inquiry}
            </h1>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="font-mono font-semibold text-gray-500">
                OPS-{ticket._id?.slice(-9)?.toUpperCase()}
              </span>
              <span>|</span>
              <span>Created {formatDateTime(ticket.createdAt)}</span>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600 flex-shrink-0 mt-0.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 0 0 4.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 0 1-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 mt-3 border-b border-gray-200 -mb-3">
          {['public', 'private'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs px-4 py-2 border-b-2 transition-colors capitalize ${activeTab === tab
                ? 'border-blue-500 text-blue-600 font-semibold'
                : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
            >
              {tab === 'public' ? 'Public Reply' : 'Private Comment'}
            </button>
          ))}
        </div>
      </div>

      {/* Compose area */}
      <div className="px-5 py-3 border-b border-gray-200">
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          {/* To field */}
          <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-100 bg-gray-50">
            <span className="text-xs text-gray-400">To:</span>
            <div className="flex items-center gap-1.5 bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">
              <div className="w-4 h-4 rounded-full bg-orange-400 flex items-center justify-center text-white text-[9px] font-bold">A</div>
              <span>{ticket.saveTo || 'General'} Team</span>
              <button className="hover:text-blue-900 ml-0.5">✕</button>
            </div>
            <span className="ml-auto text-xs text-gray-400 cursor-pointer hover:text-gray-600">Cc</span>
          </div>
          {/* Reply box */}
          <div className="px-3 py-2.5 min-h-[60px]">
            <p className="text-xs text-gray-400 italic">Add a reply...</p>
          </div>
          {/* Toolbar */}
          <div className="flex items-center justify-between px-3 py-2 border-t border-gray-100 bg-gray-50">
            <div className="flex items-center gap-3 text-gray-400">
              {['B', 'I', 'U'].map((f) => (
                <button key={f} className="text-xs font-semibold hover:text-gray-700 w-5 h-5 rounded hover:bg-gray-200">{f}</button>
              ))}
              <div className="w-px h-3.5 bg-gray-300 mx-1" />
              <button className="hover:text-gray-600">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 0 1 2.828 0L16 16m-2-2l1.586-1.586a2 2 0 0 1 2.828 0L20 14" />
                </svg>
              </button>
              <button className="hover:text-gray-600">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 1 0 2.828 2.828l6.414-6.586a4 4 0 0 0-5.656-5.656l-6.415 6.585a6 6 0 1 0 8.486 8.486L20.5 13" />
                </svg>
              </button>
            </div>
            <button className="text-xs text-blue-500 hover:text-blue-700 font-medium">Add to KB</button>
          </div>
        </div>
      </div>

      {/* Message thread */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {/* Response message */}
        <div className="flex gap-3">
          <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5">A</div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <div>
                <span className="text-sm font-semibold text-gray-800">Agent</span>
                <span className="text-xs text-gray-400 ml-2">
                  To: {ticket.saveTo || 'General'} Team
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{formatDateTime(ticket.createdAt)}</span>
              </div>
            </div>
            <div className="text-sm text-gray-700 leading-relaxed bg-gray-50 border border-gray-100 rounded-lg p-3">
              {ticket.response}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TicketDetail;
