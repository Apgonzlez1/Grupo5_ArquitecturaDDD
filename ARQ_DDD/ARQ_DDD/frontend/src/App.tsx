import { useState } from "react";



import OrdersView from "./ui/OrdersView";
import InventoryView from "./ui/InventoryView";
import ShippingView from "./ui/ShippingView";

import "./App.css";

export default function App() {
  const [tab, setTab] = useState("orders");

  return (
    <div className="app-container">
      <h1>🌐 Sistema de Gestión DDD</h1>
      <div className="tabs">
        <button className={tab === "orders" ? "active" : ""} onClick={() => setTab("orders")}>Pedidos</button>
        <button className={tab === "inventory" ? "active" : ""} onClick={() => setTab("inventory")}>Inventario</button>
        <button className={tab === "shipping" ? "active" : ""} onClick={() => setTab("shipping")}>Envíos</button>
      </div>
      {tab === "orders" && <OrdersView />}
      {tab === "inventory" && <InventoryView />}
      {tab === "shipping" && <ShippingView />}
    </div>
  );
}
