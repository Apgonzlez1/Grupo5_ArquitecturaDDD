// Servicio de aplicación del frontend: orquesta llamadas al backend
const API = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

export async function createOrder(items: {productId:string; qty:number}[]) {
  const resp = await fetch(`${API}/orders`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ items })
  });
  if (!resp.ok) throw new Error(await resp.text());
  return resp.json();
}

export async function listOrders() {
  const resp = await fetch(`${API}/orders`);
  if (!resp.ok) throw new Error(await resp.text());
  return resp.json();
}
