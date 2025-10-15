export class OrderId {
  private readonly value: string;
  constructor(value?: string) {
    this.value = value ?? Math.random().toString(36).substring(2, 9);
  }
  toString() { return this.value; }
}
