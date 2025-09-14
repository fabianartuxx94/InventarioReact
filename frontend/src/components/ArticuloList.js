import React from 'react';
import API from '../api';
import { toast } from 'react-toastify';

export default function ArticuloList({ articulos, onEdit, onDelete, refresh }) {
  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar artículo?')) return;
    try {
      await API.delete(`/articulos/${id}`);
      toast.success('Eliminado');
      refresh();
      if (onDelete) onDelete();
    } catch (err) {
      console.error(err);
      toast.error('Error eliminando');
    }
  };

  const rowClass = (a) => {
    if (a.cantidadStock <= 0) return 'status-sin-stock';
    if (a.cantidadStock <= (a.stockMinimo || 0)) return 'status-bajo-stock';
    return 'status-normal';
  };

  return (
    <div className="table-container">
      <div style={{display:'flex', justifyContent:'space-between', marginBottom:10}}>
        <h4>Lista de artículos</h4>
        <button className="btn-refresh" onClick={refresh}>Refrescar</button>
      </div>
      <table className="data-table" style={{width:'100%', borderCollapse:'collapse'}}>
        <thead>
          <tr style={{background:'#0eb2e3', color:'#fff', textAlign:'left'}}>
            <th>Articulo</th><th>Marca</th><th>Serial</th><th>Placa</th><th>Categoria</th><th>Estado</th><th>Ingreso</th><th>Stock</th><th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {articulos.map(a => (
            <tr key={a._id} className={rowClass(a)}>
              <td>{a.articulo}</td>
              <td>{a.marca}</td>
              <td>{a.serial}</td>
              <td>{a.placa}</td>
              <td>{a.categoria}</td>
              <td>{a.estado}</td>
              <td>{a.fechaIngreso ? new Date(a.fechaIngreso).toLocaleDateString() : ''}</td>
              <td>{a.cantidadStock}</td>
              <td>
                <button className="edit-button" onClick={()=>onEdit(a)}>Editar</button>
                <button className="btn-delete" style={{marginLeft:8}} onClick={()=>handleDelete(a._id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}