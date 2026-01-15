import { useState } from 'react';
import Router from 'next/router';
import API from '../lib/api';
import Cookies from 'js-cookie';
import NavBar from '../components/NavBar';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setErr('');

    try {
      const res = await API.post('/auth/login', { username, password });

      const role = res.data.roles[0]; // ✅ NOW EXISTS

      Cookies.set('token', res.data.token);
      Cookies.set('username', res.data.username);
      Cookies.set('role', role);

      redirectByRole(role);
    } catch (e) {
      setErr('Invalid username or password');
    }
  };

  const redirectByRole = (role) => {
    if (role === 'ADMIN') Router.push('/admin');
    else if (role === 'SUPPORT') Router.push('/support');
    else Router.push('/dashboard');
  };

  return (
    <>
      <NavBar />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-700">
        <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow-xl w-96">
          <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

          <input
            className="input"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            className="input"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          {err && <p className="text-red-500 text-sm mb-3">{err}</p>}

          <button className="btn-primary">Login</button>

          <p className="text-sm text-center mt-4">
            No account? <a href="/register" className="text-blue-600">Register</a>
          </p>
        </form>
      </div>
    </>
  );
}
