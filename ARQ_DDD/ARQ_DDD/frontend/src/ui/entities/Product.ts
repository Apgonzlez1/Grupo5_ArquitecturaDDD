export class Product {
  id: { toString: () => string };
  name: string;
  stock: number;
  constructor(params: { name: string; stock: number; id?: any }) {
    this.id = { toString: () => Math.random().toString(36).substring(2, 9) };
    this.name = params.name;
    this.stock = params.stock;
  }
}