import { useState } from "react";

function FormularioVehiculo({ onAgregar }) {
  const [formData, setFormData] = useState({
    marca: "",
    modelo: "",
    anio: "",
    placa: "",
    estado: "Perfecto"
  });

  const manejarCambio = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!formData.marca || !formData.modelo || !formData.placa) {
      alert("llenar todos los campos obligatorios");
      return;
    }
    onAgregar(formData);
    setFormData({ marca: "", modelo: "", anio: "", placa: "", estado: "Perfecto" });
  };

  return (
    <form onSubmit={manejarEnvio}>
      <h2>Agregar Vehiculo</h2>
      <input
        type="text"
        name="marca"
        placeholder="Marca"
        value={formData.marca}
        onChange={manejarCambio}
      />
      <input
        type="text"
        name="modelo"
        placeholder="Modelo"
        value={formData.modelo}
        onChange={manejarCambio}
      />
      <input
        type="number"
        name="anio"
        placeholder="Año"
        value={formData.anio}
        onChange={manejarCambio}
      />
      <input
        type="text"
        name="placa"
        placeholder="Placa"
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
      <button type="submit">Guardar</button>
    </form>
  );
}

export default FormularioVehiculo;
