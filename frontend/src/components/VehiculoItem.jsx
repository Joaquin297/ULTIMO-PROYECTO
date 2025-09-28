import { useState } from "react";

function VehiculoItem({ vehiculo, onEditar }) {
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({ ...vehiculo });

  const manejarCambio = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const guardarEdicion = () => {
    onEditar(formData);
    setEditando(false);
  };

  return (
    <div className="vehiculo-item">
      {editando ? (
        <div>
          <input
            type="text"
            name="marca"
            value={formData.marca}
            onChange={manejarCambio}
          />
          <input
            type="text"
            name="modelo"
            value={formData.modelo}
            onChange={manejarCambio}
          />
          <input
            type="number"
            name="anio"
            value={formData.anio}
            onChange={manejarCambio}
          />
          <input
            type="text"
            name="placa"
            value={formData.placa}
            onChange={manejarCambio}
          />
          <select name="estado" value={formData.estado} onChange={manejarCambio}>
            <option value="Perfecto">Perfecto</option>
            <option value="Daño menor">Daño menor</option>
            <option value="Reparación urgente">Reparación urgente</option>
            <option value="En reparación">En reparación</option>
            <option value="Descarte">Descarte</option>
          </select>
          <button onClick={guardarEdicion}>Guardar</button>
          <button onClick={() => setEditando(false)}>Cancelar</button>
        </div>
      ) : (
        <div>
          <p><strong>{vehiculo.marca} {vehiculo.modelo}</strong></p>
          <p>Año: {vehiculo.anio} | Placa: {vehiculo.placa} | Estado: {vehiculo.estado}</p>
          <button onClick={() => setEditando(true)}>Editar</button>
        </div>
      )}
    </div>
  );
}
export default VehiculoItem;
