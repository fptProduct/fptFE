export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
}

export const PRODUCTS_DATA: Product[] = [
  {
    id: "pvc-card-1",
    name: "Carte PVC",
    description: "Une carte de visite en PVC, QR code et puce NFC intégrée.",
    price: 39.9,
  },
];

// function get product by id
export const getProductById = (id: string): Product | undefined => {
  return PRODUCTS_DATA.find((product) => product.id === id);
};

// function get default product
export const getDefaultProduct = (): Product => {
  return PRODUCTS_DATA[0];
};

// function get all products
export const getAllProducts = (): Product[] => {
  return PRODUCTS_DATA;
};
