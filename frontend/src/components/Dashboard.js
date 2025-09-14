import React, { useState, useEffect } from 'react';
import API from '../api';
import ArticuloForm from './ArticuloForm';
import ArticuloList from './ArticuloList';
import { clearAuth, getUserFromStorage } from '../utils/auth';

export default function Dashboard({ onLogout }){
  const [articulos, setArticulos] = useState([]);
  const [editing, setEditing] = useState(null);
  const user = getUserFromStorage();

  const fetchArticulos = async () => {
    try {
      const res = await API.get('/articulos');
      setArticulos(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) {
        clearAuth();
        window.location.href = '/login';
      }
    }
  };

  useEffect(()=>{ fetchArticulos(); }, []);

  const handleLogout = () => {
    clearAuth();
    onLogout();
    window.location.href = '/login';
  };

  return (
    <div className="inventario-container">
      <div className="toolbar">
        <h2 className="title">Inventario</h2>
        <div style={{float:'right'}}>
          <span style={{marginRight:10, color:'#555'}}>Hola, {user?.nombre || user?.username}</span>
          <button className="BntMenu" onClick={handleLogout}>Cerrar sesión</button>
        </div>
      </div>

      <div className="main-grid" style={{display:'flex', gap:20}}>
        <div style={{flex:1}}>
          <ArticuloForm onSaved={() => { fetchArticulos(); setEditing(null); }} editing={editing} cancelEdit={()=>setEditing(null)} />
        </div>
        <div style={{flex:2}}>
          <ArticuloList articulos={articulos} onEdit={(a)=>setEditing(a)} onDelete={() => fetchArticulos()} refresh={() => fetchArticulos()} />
        </div>
      </div>
    </div>
  );
}