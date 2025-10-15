import type { IOrderRepository } from "../repositories/IOrderRepository";
import { Order } from "../domain/entities/Order";

export interface CreateOrderDTO {
  items: { productId: string; qty: number }[];
}

export class CreateOrderUseCase {
  constructor(private orderRepo: IOrderRepository) {}

  async execute(dto: CreateOrderDTO) {
    // Validaciones del caso de uso (application layer)
    if (!dto.items || dto.items.length === 0) {
      throw new Error("Order must have at least one item");
    }
    const order = new Order({ items: dto.items });
    await this.orderRepo.save(order);

    // Podríamos publicar un evento domain (OrderCreated), enviar correo, etc.
    return { orderId: order.id.toString(), status: order.status };
  }
}
