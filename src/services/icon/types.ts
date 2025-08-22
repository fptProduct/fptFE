export type Icon = {
  _id: string;
  name: string;
  image: string;
  slug: string;
  position: number;
  type: string;
  isPublished: boolean;
  isDefalut: boolean;
};

export type IconResponse = {
  status: boolean;
  message: string;
  payload: Icon[];
};
