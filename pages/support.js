import { useEffect, useState } from 'react';
import Router from 'next/router';
import Cookies from 'js-cookie';
import API from '../lib/api';
import NavBar from '../components/NavBar';

export default function Support() {
  const [tickets, setTickets] = useState([]);
  const [err, setErr] = useState('');

  // 🔐 allow only SUPPORT
  useEffect(() => {
    const role = Cookies.get('role');
    if (role !== 'SUPPORT') {
      Router.replace('/');
      return;
    }

    fetchAssignedTickets();
  }, []);

  const fetchAssignedTickets = async () => {
    try {
      // backend should return tickets assigned to logged-in support user
      const res = await API.get('/tickets/assigned');
      setTickets(res.data);
    } catch (e) {
      setErr('Failed to load assigned tickets');
    }
  };

  const updateStatus = async (ticketId, status) => {
    try {
      await API.put(`/tickets/${ticketId}/status`, null, {
        params: { statusStr: status },
      });
      fetchAssignedTickets();
    } catch (e) {
      alert('Failed to update status');
    }
  };

  return (
    <>
      <NavBar />

      <div className="p-6 bg-gray-100 min-h-screen">
        <h2 className="text-2xl font-bold mb-6">Support Dashboard</h2>

        {err && <p className="text-red-500 mb-4">{err}</p>}

        {tickets.length === 0 ? (
          <p className="text-gray-600">No tickets assigned to you.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tickets.map((t) => (
              <div
                key={t.id}
                className="bg-white p-4 rounded-xl shadow"
              >
                <h3 className="font-semibold text-lg">{t.subject}</h3>
                <p className="text-gray-600 text-sm mb-2">
                  {t.description}
                </p>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm font-medium">
                    Status: {t.status}
                  </span>

                  <select
                    className="border p-1 rounded"
                    value={t.status}
                    onChange={(e) =>
                      updateStatus(t.id, e.target.value)
                    }
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </div>

                <a
                  href={`/ticket/${t.id}`}
                  className="inline-block mt-3 text-blue-600 text-sm hover:underline"
                >
                  View Details →
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
