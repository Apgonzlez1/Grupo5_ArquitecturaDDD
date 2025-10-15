import React, { useEffect, useState } from "react";
import { api } from "./services/api";
import { Order } from "./entities/Order";

export default function OrdersView() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [newItems, setNewItems] = useState([{ productId: "", qty: 1 }]);

  const fetchOrders = async () => {
    const data = await api.getOrders();
    setOrders(data);
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleCreateOrder = async () => {
    await api.createOrder(newItems);
    fetchOrders();
  };

  return (
    <div>
      <h2>Pedidos</h2>

      <div>
        <h4>Nuevo Pedido</h4>
        {newItems.map((item, idx) => (
          <div key={idx}>
            <input
              placeholder="ID Producto"
              value={item.productId}
              onChange={e => {
                const copy = [...newItems];
                copy[idx].productId = e.target.value;
                setNewItems(copy);
              }}
            />
            <input
              type="number"
              value={item.qty}
              onChange={e => {
                const copy = [...newItems];
                copy[idx].qty = Number(e.target.value);
                setNewItems(copy);
              }}
            />
          </div>
        ))}
        <button onClick={handleCreateOrder}>Crear Pedido</button>
      </div>

      <h4>Pedidos Existentes</h4>
      <ul>
        {orders.map(o => (
          <li key={o.id.toString()}>
            {o.id.toString()} - Estado: {o.status}
            {o.status === "CREATED" && <button onClick={async () => { await api.approveOrder(o.id.toString()); fetchOrders(); }}>Aprobar</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}
