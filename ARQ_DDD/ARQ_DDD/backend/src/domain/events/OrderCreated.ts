export interface OrderCreated {
  type: "OrderCreated";
  payload: { orderId: string; itemsCount: number };
  occurredAt: string;
}
