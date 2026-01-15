import { useEffect, useState } from 'react';
import Router from 'next/router';
import Cookies from 'js-cookie';

export default function NavBar() {
  const [mounted, setMounted] = useState(false);
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    setMounted(true);
    setUsername(Cookies.get('username'));
    setRole(Cookies.get('role'));
  }, []);

  if (!mounted) return null; // ✅ hydration fix

  const logout = () => {
    Cookies.remove('token');
    Cookies.remove('username');
    Cookies.remove('role');
    Router.push('/');
  };

  return (
    <div className="flex justify-between items-center px-6 py-3 bg-white shadow">
      <h1 className="font-bold text-xl text-blue-600">Ticketing System</h1>

      <div className="flex items-center gap-4">
        {role === 'ADMIN' && <a href="/admin">Admin</a>}
        {role === 'SUPPORT' && <a href="/support">Support</a>}
        {role === 'USER' && <a href="/dashboard">Dashboard</a>}

        <span>Hi, {username}</span>
        <button onClick={logout} className="text-red-500">Logout</button>
      </div>
    </div>
  );
}
