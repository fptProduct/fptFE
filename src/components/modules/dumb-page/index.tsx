import { useEffect, useRef, useState } from "react";

import { removeFcmToken } from "@/fcm";
import { createEchoWebSocket } from "@/services/websocket";

const DumbPage = () => {
  const [status, setStatus] = useState<"connecting" | "open" | "closed">(
    "connecting",
  );
  const [messages, setMessages] = useState<string[]>([]);
  const wsRef = useRef<ReturnType<typeof createEchoWebSocket> | null>(null);

  useEffect(() => {
    const connect = () => {
      wsRef.current = createEchoWebSocket({
        onOpen: () => {
          setStatus("open");
          setMessages((m) => [...m, "Opened - sending probe..."]);
          wsRef.current?.send("Hello Echo!");
        },
        onMessage: (data) => {
          setMessages((m) => [...m, `Received: ${data}`]);
        },
        onClose: (e) => {
          setStatus("closed");
          setMessages((m) => [
            ...m,
            `Closed (code=${e.code}, reason=${e.reason || ""})`,
          ]);
        },
        onError: (e) => {
          setMessages((m) => [
            ...m,
            `Error: ${String((e as any)?.message || e)}`,
          ]);
        },
        autoReconnect: true,
        reconnectDelayMs: 1000,
        maxReconnectAttempts: 5,
      });
    };

    connect();

    return () => {
      wsRef.current?.close();
      wsRef.current = null;
    };
  }, []);

  const sendPing = () => wsRef.current?.send("Hello Echo!");
  const closeWs = () => wsRef.current?.close();
  const reconnect = () => {
    wsRef.current?.close();
  };

  return (
    <div className="space-y-4 p-6">
      <h1 className="text-xl font-semibold">DumbPage</h1>
      <div className="space-y-3 rounded border p-4">
        <div>
          WebSocket status: <b>{status}</b>
        </div>
        <div className="flex gap-2">
          <button
            className="rounded bg-green-600 px-3 py-1 text-white disabled:opacity-50"
            onClick={sendPing}
            disabled={status !== "open"}
          >
            Send "Hello Echo!"
          </button>
          <button
            className="rounded bg-gray-600 px-3 py-1 text-white"
            onClick={closeWs}
          >
            Close
          </button>
          <button
            className="rounded bg-blue-600 px-3 py-1 text-white"
            onClick={reconnect}
          >
            Reconnect
          </button>
        </div>
        <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded bg-black/10 p-2">
          {messages.join("\n")}
        </pre>

        <button
          className="rounded bg-gray-600 px-3 py-1 text-white"
          onClick={removeFcmToken}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default DumbPage;
//
