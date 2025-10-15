import { OrderId } from "../value-objects/OrderId";

export type OrderStatus = "CREATED" | "CANCELLED" | "SHIPPED";

export class Order {
  readonly id: OrderId;
  readonly items: { productId: string; qty: number }[];
  status: OrderStatus;
  createdAt: Date;

  constructor(params: { id?: OrderId; items: { productId: string; qty: number }[] }) {
    this.id = params.id ?? new OrderId();
    this.items = params.items;
    this.status = "CREATED";
    this.createdAt = new Date();
  }

  totalQuantity(): number {
    return this.items.reduce((s, it) => s + it.qty, 0);
  }

  cancel() {
    if (this.status === "SHIPPED") throw new Error("Cannot cancel shipped order");
    this.status = "CANCELLED";
  }
}
