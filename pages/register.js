import { useState } from 'react';
import Router from 'next/router';
import API from '../lib/api';
import Cookies from 'js-cookie';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState('USER');
  const [err, setErr] = useState('');

  // const submit = async (e) => {
  //   e.preventDefault();
  //   setErr('');

  //   try {
  //     const res = await API.post('/auth/register', {
  //       username,
  //       password,
  //       fullName,
  //       role,
  //     });

  //     Cookies.set('token', res.data.token);
  //     Cookies.set('username', res.data.username);

  //     Router.push('/dashboard');
  //   } catch (error) {
  //     setErr(
  //       error.response?.data?.message ||
  //       error.response?.data ||
  //       'Registration failed'
  //     );
  //   }
  // };
  const submit = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post('/auth/register', {
      username,
      password,
      fullName,
      role,
    });

    Cookies.set('token', res.data.token);
    Cookies.set('username', res.data.username);
    Cookies.set('role', role); // ✅ save role

    redirectByRole(role);
  } catch (error) {
    setErr('Registration failed');
  }
};

const redirectByRole = (role) => {
  if (role === 'ADMIN') Router.push('/admin');
  else if (role === 'SUPPORT') Router.push('/support');
  else Router.push('/dashboard');
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-600">
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded-xl shadow-xl w-96"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

        <input
          className="input"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <input
          className="input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          className="input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select
          className="input"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="USER">USER</option>
          <option value="SUPPORT">SUPPORT</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        {err && <p className="text-red-500 text-sm mb-3">{err}</p>}

        <button type="submit" className="btn-primary">
          Register
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account?{' '}
          <a href="/" className="text-blue-600">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
