import { useState } from "react";
import ListaVehiculos from "./components/ListaVehiculos";
import FormularioVehiculo from "./components/FormularioVehiculo";

function App() {
  //para guardar los vehículos
  const [vehiculos, setVehiculos] = useState([
    { id: 1, marca: "Toyota", modelo: "Corolla", anio: 2018, placa: "P123ABC", estado: "Perfecto" },
    { id: 2, marca: "Honda", modelo: "Civic", anio: 2020, placa: "P456DEF", estado: "Daño menor" }
  ]);

  //para agregar un nuevo carro
  const agregarVehiculo = (nuevoVehiculo) => {
    setVehiculos([...vehiculos, { ...nuevoVehiculo, id: Date.now() }]);
  };

  //para editar un vehículo existente
  const editarVehiculo = (vehiculoEditado) => {
    const vehiculosActualizados = vehiculos.map((v) =>
      v.id === vehiculoEditado.id ? vehiculoEditado : v
    );
    setVehiculos(vehiculosActualizados);
  };

  return (
    <div className="contenedor">
      <h1>Control de Vehiculos</h1>
      <FormularioVehiculo onAgregar={agregarVehiculo} />
      <ListaVehiculos
        vehiculos={vehiculos}
        onEditar={editarVehiculo}
      />
    </div>
  );
}

export default App;

