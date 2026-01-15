import { useEffect, useState } from 'react';
import Router from 'next/router';
import Cookies from 'js-cookie';
import API from '../lib/api';
import NavBar from '../components/NavBar';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    if (Cookies.get('role') !== 'ADMIN') Router.replace('/');
    fetchData();
  }, []);

  const fetchData = async () => {
    const u = await API.get('/admin/users');
    const t = await API.get('/tickets/all');
    setUsers(u.data);
    setTickets(t.data);
  };

  const supportUsers = users.filter(u =>
    Array.from(u.roles).includes('ROLE_SUPPORT')
  );

  return (
    <>
      <NavBar />
      <div className="p-6 bg-gray-100 min-h-screen">

        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

        <h3 className="font-semibold mb-2">All Tickets</h3>

        {tickets.map(t => (
          <div key={t.id} className="bg-white p-4 mb-3 rounded shadow">
            <p className="font-semibold">{t.subject}</p>
            <p>Status: {t.status}</p>

            <select
              className="border p-2 mt-2"
              onChange={e =>
                API.put(`/tickets/${t.id}/assign`, null, {
                  params: { assigneeId: e.target.value }
                }).then(fetchData)
              }
            >
              <option>Assign Support</option>
              {supportUsers.map(s => (
                <option key={s.id} value={s.id}>
                  {s.username}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
    </>
  );
}
