import React, { useEffect, useState } from 'react';
import API from '../services/api';
import { Link } from 'react-router-dom';

export default function Dashboard(){
  const [pdfs, setPdfs] = useState([]);
  useEffect(()=> { fetchList(); }, []);
  async function fetchList(){
    const res = await API.get('/api/pdfs');
    setPdfs(res.data);
  }
  async function del(uuid){
    if (!confirm('Delete?')) return;
    await API.delete(`/api/pdfs/${uuid}`);
    fetchList();
  }
  return (
    <div>
      <h3>My Library</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead><tr><th>Title</th><th>Uploaded</th><th>Actions</th></tr></thead>
        <tbody>
          {pdfs.map(p => (
            <tr key={p.uuid} style={{ borderTop: '1px solid #eee' }}>
              <td>{p.title}</td>
              <td>{new Date(p.createdAt).toLocaleString()}</td>
              <td>
                <Link to={`/reader/${p.uuid}`} style={{ marginRight: 8 }}>Open</Link>
                <button onClick={()=>del(p.uuid)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
