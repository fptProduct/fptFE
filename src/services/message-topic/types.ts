export type InfoTopic = {
  topic: string;
  successCount: number;
  failureCount: number;
};

export type Payload = {
  fcmToken: string;
  results: {
    PUBLIC: InfoTopic;
    USER: InfoTopic;
  };
};

export type SubscribeMessageTopicResponse = {
  status: number;
  message: string;
  payload: Payload;
};

export type UnSubscribeMessageTopicResponse = SubscribeMessageTopicResponse;
