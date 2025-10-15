import React, { useEffect, useState } from "react";
import { api } from "./services/api";
import type { Shipment } from "./entities/Shipment";


export default function ShippingView() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [orderId, setOrderId] = useState<string>("");

  const fetchShipments = async () => {
    const data = await api.getShipments();
    setShipments(data);
  };

  useEffect(() => { fetchShipments(); }, []);

  const handleCreateShipment = async () => {
    await api.createShipment(orderId);
    fetchShipments();
  };

  return (
    <div>
      <h2>Envíos</h2>
      <div>
        <input placeholder="ID Pedido" value={orderId} onChange={e => setOrderId(e.target.value)} />
        <button onClick={handleCreateShipment}>Crear Envío</button>
      </div>

      <ul>
        {shipments.map(s => (
          <li key={s.id.toString()}>
            {s.id.toString()} - Pedido: {s.orderId} - Estado: {s.status}
            {s.status === "PENDING" && <button onClick={async () => { await api.startShipment(s.id.toString()); fetchShipments(); }}>Iniciar</button>}
            {s.status === "IN_TRANSIT" && <button onClick={async () => { await api.deliverShipment(s.id.toString()); fetchShipments(); }}>Entregar</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}
