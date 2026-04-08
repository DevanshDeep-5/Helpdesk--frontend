import { useState } from 'react';
import axios from 'axios';

const API_URL = 'https://helpdesk-backend-1-l7fw.onrender.com/api/knowledge';

const initialForm = {
  inquiry: '',
  response: '',
  saveTo: 'General',
  expiration: '',
  autocomplete: false,
};

function CreateDrawer({ onClose, onSaved }) {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  async function handleSaveKB() {
    if (!form.inquiry.trim() || !form.response.trim()) {
      setError('Inquiry and Response are required.');
      return;
    }
    setError('');
    setSaving(true);
    try {
      await axios.post(API_URL, form);
      setForm(initialForm);
      onSaved();
      onClose();
    } catch (err) {
      console.error('Save error:', err);
      setError('Failed to save. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  function handleDraft() {
    console.log('Saved local draft:', form);
    onClose();
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/30 z-40 overlay-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 h-full w-[420px] bg-white shadow-2xl z-50 flex flex-col drawer-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900">New Knowledge Entry</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              New Inquiry
            </label>
            <textarea
              name="inquiry"
              value={form.inquiry}
              onChange={handleChange}
              placeholder="Type the inquiry or question..."
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-y placeholder-gray-400 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              New Response
            </label>
            <textarea
              name="response"
              value={form.response}
              onChange={handleChange}
              placeholder="Type the response or answer..."
              rows={4}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-y placeholder-gray-400 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              Save To
            </label>
            <select
              name="saveTo"
              value={form.saveTo}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition bg-white"
            >
              <option value="General">General</option>
              <option value="Billing">Billing</option>
              <option value="Technical">Technical</option>
              <option value="HR">HR</option>
              <option value="Legal">Legal</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              Expiration Date
            </label>
            <input
              type="date"
              name="expiration"
              value={form.expiration}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
            />
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-sm font-medium text-gray-700">Autocomplete</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="autocomplete"
                checked={form.autocomplete}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-blue-500 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
            </label>
          </div>

          {error && (
            <p className="text-xs text-red-500 font-medium">{error}</p>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-200 flex gap-3">
          <button
            onClick={handleSaveKB}
            disabled={saving}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg py-2.5 transition-colors"
          >
            {saving ? 'Saving...' : 'Save to KB'}
          </button>
        </div>
      </div>
    </>
  );
}

export default CreateDrawer;
