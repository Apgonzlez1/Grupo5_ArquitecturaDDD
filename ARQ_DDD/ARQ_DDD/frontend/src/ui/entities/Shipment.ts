export class Shipment {
  id: { toString: () => string };
  orderId: string;
  status: string;
  constructor(params: { orderId: string }) {
    this.id = { toString: () => Math.random().toString(36).substring(2, 9) };
    this.orderId = params.orderId;
    this.status = "PENDING";
  }
  start() {
    if (this.status === "PENDING") this.status = "IN_TRANSIT";
  }
  deliver() {
    if (this.status === "IN_TRANSIT") this.status = "DELIVERED";
  }
}