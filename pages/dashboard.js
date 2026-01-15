import { useEffect, useState } from 'react';
import Router from 'next/router';
import Cookies from 'js-cookie';
import API from '../lib/api';
import NavBar from '../components/NavBar';
import TicketCard from '../components/TicketCard';

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [err, setErr] = useState('');

  useEffect(() => {
    const role = Cookies.get('role');
    if (role !== 'USER') {
      Router.replace('/');
      return;
    }

    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await API.get('/tickets/mine');
      setTickets(res.data);
    } catch {
      Router.replace('/');
    }
  };

  const create = async (e) => {
    e.preventDefault();
    try {
      await API.post('/tickets', { subject, description, priority });
      setSubject('');
      setDescription('');
      fetchTickets();
    } catch {
      setErr('Failed to create ticket');
    }
  };

  return (
    <>
      <NavBar />
      <div className="p-6 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold mb-4">Create Ticket</h2>

        <form onSubmit={create} className="bg-white p-6 rounded-xl shadow max-w-md">
          <input className="input" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject" required />
          <textarea className="input" value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required />
          <select className="input" value={priority} onChange={e => setPriority(e.target.value)}>
            <option>LOW</option>
            <option>MEDIUM</option>
            <option>HIGH</option>
            <option>URGENT</option>
          </select>

          {err && <p className="text-red-500 text-sm">{err}</p>}
          <button className="btn-primary">Create</button>
        </form>

        <h2 className="text-2xl font-bold mt-10 mb-4">Your Tickets</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tickets.map(t => (
            <a key={t.id} href={`/ticket/${t.id}`}>
              <TicketCard ticket={t} />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
