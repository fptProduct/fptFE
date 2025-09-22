export type Payload = {
  PUBLIC: string;
  USER: string;
};

export type GetMessageTopicResponse = {
  status: number;
  message: string;
  payload: Payload;
};
