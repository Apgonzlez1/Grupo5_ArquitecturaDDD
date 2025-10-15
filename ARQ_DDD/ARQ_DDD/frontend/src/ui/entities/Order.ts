export class Order {
  id: { toString: () => string };
  status: string;
  items: { productId: string; qty: number }[];
  constructor(params: { items: { productId: string; qty: number }[] }) {
    this.id = { toString: () => Math.random().toString(36).substring(2, 9) };
    this.status = "CREATED";
    this.items = params.items;
  }
  approve() {
    if (this.status === "CREATED") this.status = "APPROVED";
  }
}