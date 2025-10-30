export type products = {
  _id: string;
  name: string;
  description: string;
  price: number;
};

export type ProductsResponse = {
  status: number;
  message: string;
  payload: {
    data: products[];
    total: number;
  };
};

export type ProductsDetailResponse = {
  status: number;
  message: string;
  payload: products;
};
