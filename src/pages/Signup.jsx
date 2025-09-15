import React, { useState } from 'react';
import API from '../services/api';
import { saveToken } from '../services/auth';

export default function Signup(){
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [name, setName] = useState(''), [err, setErr] = useState('');
  const submit = async e => {
    e.preventDefault();
    try {
      const res = await API.post('/api/auth/signup', { email, password, name });
      saveToken(res.data.token);
      window.location.href = '/dashboard';
    } catch (err) { setErr(err.response?.data?.msg || 'Signup failed'); }
  };
  return (
    <form onSubmit={submit} style={{ maxWidth: 420 }}>
      <h3>Signup</h3>
      {err && <div style={{ color: 'red' }}>{err}</div>}
      <div><input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} /></div>
      <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
      <div><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
      <button type="submit">Signup</button>
    </form>
  );
}
