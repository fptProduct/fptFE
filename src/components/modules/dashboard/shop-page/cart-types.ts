export interface CartItem {
  id: string;
  productId?: string;
  productName: string;
  glowave: string | null;
  name: string;
  subtitle: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}
