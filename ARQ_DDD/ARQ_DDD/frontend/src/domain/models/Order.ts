import { OrderId } from "../valueObjects/OrderId";

export type OrderStatus = "CREATED" | "CANCELLED" | "SHIPPED";

export class Order {
  id: OrderId;
  items: { productId: string; qty: number }[];
  status: OrderStatus;
  constructor(params: { id?: OrderId; items: { productId: string; qty: number }[]; status?: OrderStatus }) {
    this.id = params.id ?? new OrderId();
    this.items = params.items;
    this.status = params.status ?? "CREATED";
  }
}
