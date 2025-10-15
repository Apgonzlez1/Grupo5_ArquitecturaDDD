import express from "express";
import cors from "cors";
import { InMemoryOrderRepository } from "./infrastructure/persistence/InMemoryOrderRepository";
import { createOrderRouter } from "./infrastructure/http/OrderController";

const app = express();
app.use(cors());
app.use(express.json());

const orderRepo = new InMemoryOrderRepository();
app.use("/api/orders", createOrderRouter(orderRepo));

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => console.log(`Backend listening on http://localhost:${PORT}`));
