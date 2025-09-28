import VehiculoItem from "./VehiculoItem";

function ListaVehiculos({ vehiculos, onEditar }) {
  return (
    <div>
      <h2>Lista de Vehículos</h2>
      {vehiculos.length === 0 ? (
        <p>No hay vehiculos registrados</p>
      ) : (
        vehiculos.map((vehiculo) => (
          <VehiculoItem
            key={vehiculo.id}
            vehiculo={vehiculo}
            onEditar={onEditar}
          />
        ))
      )}
    </div>
  );
}

export default ListaVehiculos;
