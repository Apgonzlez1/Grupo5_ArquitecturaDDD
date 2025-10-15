import { IOrderRepository } from "../../repositories/IOrderRepository";
import { Order } from "../../domain/value-objects/Order";
import { OrderId } from "../../domain/value-objects/OrderId";

export class InMemoryOrderRepository implements IOrderRepository {
  private items: Map<string, Order> = new Map();

  async save(order: Order): Promise<void> {
    this.items.set(order.id.toString(), order);
  }

  async findById(id: OrderId): Promise<Order | null> {
    return this.items.get(id.toString()) ?? null;
  }

  async list(): Promise<Order[]> {
    return Array.from(this.items.values());
  }
}
