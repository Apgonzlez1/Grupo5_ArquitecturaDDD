import { Order } from "../domain/value-objects/Order";
import { OrderId } from "../domain/value-objects/OrderId";

export interface IOrderRepository {
  save(order: Order): Promise<void>;
  findById(id: OrderId): Promise<Order | null>;
  list(): Promise<Order[]>;
}
