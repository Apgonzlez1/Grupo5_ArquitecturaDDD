import React, { useEffect, useState } from "react";
import { createOrder, listOrders } from "../application/orderService";
import "./App.css";

export default function App() {
  const [orders, setOrders] = useState<any[]>([]);
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      const data = await listOrders();
      setOrders(data);
    } catch (err) {
      console.error("Error loading orders", err);
    }
  }

  async function handleCreateOrder(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createOrder([{ productId, qty: Number(qty) }]);
      setProductId("");
      setQty(1);
      await loadOrders();
    } catch (err: any) {
      alert(err.message || "Error creating order");
    }
  }

  return (
    <div className="app-container">
      <h1>📦 Sistema de Gestión de Pedidos</h1>
      <p>Administra los pedidos de forma sencilla (demo DDD con React + Node).</p>

      <form onSubmit={handleCreateOrder}>
        <input
          type="text"
          placeholder="ID del producto"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Cantidad"
          min={1}
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          required
        />
        <button type="submit">➕ Crear Pedido</button>
      </form>

      <h2>📋 Lista de Pedidos</h2>
      {orders.length === 0 ? (
        <p>No hay pedidos registrados.</p>
      ) : (
        <ul className="orders-list">
          {orders.map((order) => (
            <li key={order.id} className="order-card">
              <div className="order-header">
                <span className="order-id">ID: {order.id}</span>
                <span
                  className={`order-status status-${order.status.toLowerCase()}`}
                >
                  {order.status}
                </span>
              </div>
              <div className="order-items">
                🛒 {order.items.map((i: any) => `${i.productId} (x${i.qty})`).join(", ")}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
