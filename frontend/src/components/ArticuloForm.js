import React, { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";

export default function ArticuloForm({ onSaved, editing, cancelEdit }) {
  const [form, setForm] = useState({
    articulo: "",
    marca: "",
    serial: "",
    placa: "",
    categoria: "",
    estado: "funcional",
    fechaIngreso: "",
    stockMinimo: 0,
    cantidadStock: 0,
  });

  useEffect(() => {
    if (editing) {
      const copy = { ...editing };
      copy.fechaIngreso = copy.fechaIngreso
        ? new Date(copy.fechaIngreso).toISOString().slice(0, 10)
        : "";
      setForm(copy);
    } else {
      setForm({
        articulo: "",
        marca: "",
        serial: "",
        placa: "",
        categoria: "",
        estado: "funcional",
        fechaIngreso: "",
        stockMinimo: 0,
        cantidadStock: 0,
      });
    }
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({
      ...s,
      [name]: name.includes("stock") ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await API.put(`/articulos/${editing._id}`, form);
        toast.success("Artículo actualizado");
      } else {
        await API.post("/articulos", form);
        toast.success("Artículo creado");
      }
      onSaved();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.msg || "Error al guardar");
    }
  };

  return (
    <div className="form-card">
      <h3>{editing ? "Editar Artículo" : "Nuevo Artículo"}</h3>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 5 }}>
        <label>Articulo </label>
        <input
          name="articulo"
          placeholder="Articulo"
          value={form.articulo}
          onChange={handleChange}
          className="text-field"
          required
        />
        <label>Marca </label>
        <input
          name="marca"
          placeholder="Marca"
          value={form.marca}
          onChange={handleChange}
          className="text-field"
        />
        <label>Serial </label>
        <input
          name="serial"
          placeholder="Serial"
          value={form.serial}
          onChange={handleChange}
          className="text-field"
        />
        <label>Placa </label>
        <input
          name="placa"
          placeholder="Placa"
          value={form.placa}
          onChange={handleChange}
          className="text-field"
        />
        <label>Categoria </label>
        <input
          name="categoria"
          placeholder="Categoria"
          value={form.categoria}
          onChange={handleChange}
          className="text-field"
        />
        <label>Estado </label>
        <select
          name="estado"
          value={form.estado}
          onChange={handleChange}
          className="text-field"
        >
          <option value="nuevo">nuevo</option>
          <option value="funcional">funcional</option>
          <option value="dañado">dañado</option>
        </select>
        <label>Fecha De Ingreso </label>
        <input
          type="date"
          name="fechaIngreso"
          value={form.fechaIngreso}
          onChange={handleChange}
          className="text-field"
        />
        <label> Stock Minimo </label>
        <input
          type="number"
          name="stockMinimo"
          placeholder="Stock mínimo"
          value={form.stockMinimo}
          onChange={handleChange}
          className="text-field"
        />
        <label> Stock Disponible </label>
        <input
          type="number"
          name="cantidadStock"
          placeholder="Cantidad en stock"
          value={form.cantidadStock}
          onChange={handleChange}
          className="text-field"
        />
        <div style={{ display: "flex", gap: 10 }}>
          <button className="BntMenu" type="submit">
            {editing ? "Actualizar" : "Agregar"}
          </button>
          {editing ? (
            <button type="button" className="btnAccion" onClick={cancelEdit}>
              Cancelar
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
