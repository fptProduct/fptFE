// Lightweight WebSocket helper for connecting to the public echo server
// Usage example:
// const ws = createEchoWebSocket({
//   onOpen: () => ws.send("Hello"),
//   onMessage: (data) => console.log("echo:", data),
// });

export type EchoWebSocketOptions = {
  url?: string;
  onOpen?: (event: Event) => void;
  onMessage?: (data: string) => void;
  onClose?: (event: CloseEvent) => void;
  onError?: (event: Event) => void;
  autoReconnect?: boolean;
  reconnectDelayMs?: number; // backoff starting delay
  maxReconnectAttempts?: number; // 0 = infinite
};

export type EchoWebSocketController = {
  send: (message: string | Record<string, unknown>) => void;
  close: () => void;
  getSocket: () => WebSocket | null;
};

const DEFAULT_URL = "wss://ws.ifelse.io/";

export function createEchoWebSocket(
  options: EchoWebSocketOptions = {},
): EchoWebSocketController {
  const {
    url = DEFAULT_URL,
    onOpen,
    onMessage,
    onClose,
    onError,
    autoReconnect = true,
    reconnectDelayMs = 1000,
    maxReconnectAttempts = 0,
  } = options;

  let socket: WebSocket | null = null;
  let reconnectAttempts = 0;
  let manuallyClosed = false;

  const getSocket = () => socket;

  const connect = () => {
    if (manuallyClosed) return;
    socket = new WebSocket(url);

    socket.addEventListener("open", (event) => {
      reconnectAttempts = 0;
      onOpen?.(event);
    });

    socket.addEventListener("message", (event) => {
      try {
        // event.data may be string or Blob; try to handle string primarily
        if (typeof event.data === "string") {
          onMessage?.(event.data);
        } else if (event.data instanceof Blob) {
          event.data
            .text()
            .then((text) => onMessage?.(text))
            .catch(() => {
              onMessage?.("");
            });
        } else {
          onMessage?.(String(event.data));
        }
      } catch {
        // no-op
      }
    });

    socket.addEventListener("close", (event) => {
      onClose?.(event);
      if (!manuallyClosed && autoReconnect) {
        if (
          maxReconnectAttempts === 0 ||
          reconnectAttempts < maxReconnectAttempts
        ) {
          const delay = reconnectDelayMs * Math.max(1, reconnectAttempts + 1);
          reconnectAttempts += 1;
          setTimeout(connect, delay);
        }
      }
    });

    socket.addEventListener("error", (event) => {
      onError?.(event);
      // errors often precede close; rely on close handler for reconnect
    });
  };

  const send = (message: string | Record<string, unknown>) => {
    if (!socket || socket.readyState !== WebSocket.OPEN) return;
    const payload =
      typeof message === "string" ? message : JSON.stringify(message);
    socket.send(payload);
  };

  const close = () => {
    manuallyClosed = true;
    try {
      socket?.close();
    } catch {
      // ignore
    }
    socket = null;
  };

  // Immediately initiate the connection
  connect();

  return { send, close, getSocket };
}
