import express from "express";
import { CreateOrderUseCase } from "../../application/CreateOrderUseCase";
import { IOrderRepository } from "../../repositories/IOrderRepository";
import { OrderId } from "../../domain/value-objects/OrderId";

export function createOrderRouter(orderRepo: IOrderRepository) {
  const router = express.Router();
  const createOrderUseCase = new CreateOrderUseCase(orderRepo);

  router.post("/", async (req, res) => {
    try {
      const dto = req.body;
      const result = await createOrderUseCase.execute(dto);
      res.status(201).json(result);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  router.get("/:id", async (req, res) => {
    try {
      const id = new OrderId(req.params.id);
      const order = await orderRepo.findById(id);
      if (!order) return res.status(404).json({ message: "not found" });
      res.json({ id: order.id.toString(), items: order.items, status: order.status });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  router.get("/", async (req, res) => {
    const list = await orderRepo.list();
    res.json(list.map(o => ({ id: o.id.toString(), items: o.items, status: o.status })));
  });

  return router;
}
