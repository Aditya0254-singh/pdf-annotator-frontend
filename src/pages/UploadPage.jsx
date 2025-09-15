import React, { useState } from 'react';
import API from '../services/api';

export default function UploadPage(){
  const [file, setFile] = useState(null), [title, setTitle] = useState(''), [msg, setMsg] = useState('');
  const submit = async e => {
    e.preventDefault();
    if (!file) return setMsg('Select a file');
    const fd = new FormData();
    fd.append('pdf', file);
    fd.append('title', title);
    try {
      await API.post('/api/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMsg('Uploaded. Go to dashboard.');
    } catch (err) { setMsg('Upload failed'); }
  };
  return (
    <form onSubmit={submit}>
      <h3>Upload PDF</h3>
      <div><input type="text" placeholder="Title (optional)" value={title} onChange={e=>setTitle(e.target.value)} /></div>
      <div><input type="file" accept="application/pdf" onChange={e=>setFile(e.target.files[0])} /></div>
      <button type="submit">Upload</button>
      {msg && <div>{msg}</div>}
    </form>
  );
}
