import React, { useEffect, useState } from "react";
import { api } from "./services/api";
import type { Product } from "./entities/Product";



export default function InventoryView() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = async () => {
    const data = await api.getProducts();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleUpdateStock = async (id: string, qty: number) => {
    await api.updateStock(id, qty);
    fetchProducts();
  };

  return (
    <div>
      <h2>Inventario</h2>
      <ul>
        {products.map(p => (
          <li key={p.id.toString()}>
            {p.name} - Stock: {p.stock}
            <button onClick={() => handleUpdateStock(p.id.toString(), p.stock + 1)}>+1</button>
            <button onClick={() => handleUpdateStock(p.id.toString(), p.stock - 1)}>-1</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
