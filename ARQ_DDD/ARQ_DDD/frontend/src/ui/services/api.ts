import { Order } from "../entities/Order";
import { Product } from "../entities/Product";
import { Shipment } from "../entities/Shipment";


// Datos iniciales simulados
let orders: Order[] = [];
let products: Product[] = [
  new Product({ name: "Laptop", stock: 10, id: undefined }),
  new Product({ name: "Mouse", stock: 50, id: undefined }),
];
let shipments: Shipment[] = [];

export const api = {
  // PEDIDOS
  getOrders: async () => orders,
  createOrder: async (items: { productId: string; qty: number }[]) => {
    const order = new Order({ items });
    orders.push(order);
    return order;
  },
  approveOrder: async (id: string) => {
    const order = orders.find(o => o.id.toString() === id);
    if (order) order.approve();
    return order;
  },

  // INVENTARIO
  getProducts: async () => products,
  updateStock: async (id: string, qty: number) => {
    const product = products.find(p => p.id.toString() === id);
    if (!product) throw new Error("Producto no encontrado");
    product.stock = qty;
    return product;
  },

  // ENVÍOS
  getShipments: async () => shipments,
  createShipment: async (orderId: string) => {
    const shipment = new Shipment({ orderId });
    shipments.push(shipment);
    return shipment;
  },
  startShipment: async (id: string) => {
    const shipment = shipments.find(s => s.id.toString() === id);
    if (shipment) shipment.start();
    return shipment;
  },
  deliverShipment: async (id: string) => {
    const shipment = shipments.find(s => s.id.toString() === id);
    if (shipment) shipment.deliver();
    return shipment;
  },
};
