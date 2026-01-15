import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import API from '../../lib/api';

export default function TicketDetail() {
  const router = useRouter();
  const { id } = router.query;

  const [ticket, setTicket] = useState(null);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('');
  const role = Cookies.get('role');

  useEffect(() => {
    if (!role) router.replace('/');
  }, [role, router]);

  useEffect(() => {
    if (!id) return;

    API.get(`/tickets/${id}`)
      .then(res => setTicket(res.data))
      .catch(() => router.replace('/'));
  }, [id, router]);

  const reload = async () => {
    const res = await API.get(`/tickets/${id}`);
    setTicket(res.data);
  };

  const addComment = async () => {
    if (!comment.trim()) return;
    await API.post(`/tickets/${id}/comment`, comment);
    setComment('');
    reload();
  };

  const changeStatus = async () => {
    if (!status) return;
    await API.put(`/tickets/${id}/status`, null, {
      params: { statusStr: status }
    });
    setStatus('');
    reload();
  };

  if (!ticket) return <p>Loading...</p>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-2xl font-bold">{ticket.subject}</h2>
        <p className="text-gray-600 mb-2">{ticket.description}</p>

        <div className="flex gap-3 mb-4">
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded">
            {ticket.status}
          </span>
          <span className="px-2 py-1 bg-red-100 text-red-700 rounded">
            {ticket.priority}
          </span>
        </div>

        {/* COMMENTS */}
        <h3 className="font-semibold mb-2">Comments</h3>
        <ul className="space-y-2 mb-4">
          {ticket.comments?.map(c => (
            <li key={c.id} className="border p-2 rounded">
              <p>{c.text}</p>
              <span className="text-xs text-gray-500">
                — {c.authorUsername}
              </span>
            </li>
          ))}
        </ul>

        {/* ADD COMMENT */}
        <textarea
          className="border w-full p-2 mb-2"
          value={comment}
          onChange={e => setComment(e.target.value)}
          placeholder="Add comment"
        />
        <button onClick={addComment} className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Comment
        </button>

        {/* 🔐 STATUS — ONLY SUPPORT / ADMIN */}
        {(role === 'SUPPORT' || role === 'ADMIN') && (
          <div className="mt-6">
            <label className="font-semibold block mb-1">Change Status</label>
            <select
              className="border p-2 mr-2"
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="">Select</option>
              <option>OPEN</option>
              <option>IN_PROGRESS</option>
              <option>RESOLVED</option>
              <option>CLOSED</option>
            </select>
            <button onClick={changeStatus} className="bg-green-600 text-white px-4 py-2 rounded">
              Change
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
