import React, { useState } from 'react';
import API from '../services/api';
import { saveToken } from '../services/auth';

export default function Login(){
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault();
    try {
      const res = await API.post('/api/auth/login', { email, password });
      saveToken(res.data.token);
      window.location.href = '/dashboard';
    } catch (err) { setErr(err.response?.data?.msg || 'Login failed'); }
  };
  return (
    <form onSubmit={submit} style={{ maxWidth: 420 }}>
      <h3>Login</h3>
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
      <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
      <button type="submit">Login</button>
    </form>
  );
}
