import { useState, useEffect } from 'react';
import axios from 'axios';
import TopNav from '../components/TopNav';
import Sidebar from '../components/Sidebar';
import TicketList from '../components/TicketList';
import TicketDetail from '../components/TicketDetail';
import TicketMeta from '../components/TicketMeta';
import CreateDrawer from '../components/CreateDrawer';

const API_URL = 'https://helpdesk-backend-1-l7fw.onrender.com/api/knowledge';

function Home() {
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('my-tickets');

  async function fetchTickets() {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setTickets(res.data);
    } catch (err) {
      console.error('Error fetching tickets:', err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTickets();
  }, []);

  function handleTicketSelect(ticket) {
    setSelectedTicket(ticket);
  }

  function handleMetaClose() {
    setSelectedTicket(null);
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-100">
      <TopNav onCreateClick={() => setDrawerOpen(true)} />

      {/* Main 4-column layout */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeItem={activeFilter} onItemClick={setActiveFilter} />

        <TicketList
          tickets={tickets}
          loading={loading}
          selectedId={selectedTicket?._id}
          onSelect={handleTicketSelect}
        />

        <TicketDetail ticket={selectedTicket} />

        {selectedTicket && (
          <TicketMeta ticket={selectedTicket} onClose={handleMetaClose} />
        )}
      </div>

      {drawerOpen && (
        <CreateDrawer
          onClose={() => setDrawerOpen(false)}
          onSaved={fetchTickets}
        />
      )}
    </div>
  );
}

export default Home;
