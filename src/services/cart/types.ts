export type Glowave = {
  _id: string;
  name: string;
};

export type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
};

export type CartRequest = {
  glowave: string; // glowaveId
  product: string; // productId
  title: string;
  subTitle: string;
  quantity: number;
  frontCard: string;
  backCard: string;
};

export type CartItem = {
  _id: string;
  glowave: Glowave;
  product: Product;
  title: string;
  subTitle: string;
  quantity: number;
};

export type CartResponse = {
  status: number;
  code: number;
  message: string;
  payload: {
    products: CartItem[];
  };
};

//Update quantity
export type UpdateQuantityRequest = {
  id: string;
  quantity: number;
};

export type UpdateQuantityResponse = {
  status: number;
  message: string;
  payload: {
    products: CartItem[];
  };
};

export type DeleteCartRequest = {
  id: string;
};

export type DeleteCartResponse = {
  status: number;
  code: number;
  message: string;
  payload: {
    products: CartItem[];
  };
};
