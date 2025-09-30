import { useEffect, useState } from "react";

import { requestPermission } from "@/fcm";

export default function PushTestPage() {
  const [currentToken, setCurrentToken] = useState<string>("");
  const [result, setResult] = useState<string>("");

  const getToken = async () => {
    try {
      const token = await requestPermission();
      if (token) {
        setCurrentToken(token);
      }
    } catch {
      setResult("Error getting token");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(currentToken);
      setResult("Copied current token to clipboard");
    } catch {
      setResult("Copy failed");
    }
  };

  useEffect(() => {
    // Try get token once on mount for convenience
    getToken();
  }, []);

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <h1 className="text-xl font-semibold">Push Test</h1>

      <div className="space-y-3 rounded border p-4">
        <div className="flex items-center gap-2">
          <button
            className="rounded bg-blue-600 px-3 py-1 text-white"
            onClick={getToken}
          >
            Get FCM token
          </button>
          <button
            className="rounded bg-gray-700 px-3 py-1 text-white disabled:opacity-50"
            onClick={copy}
            disabled={!currentToken}
          >
            Copy token
          </button>
        </div>
        <label className="block text-sm">Current token:</label>
        <textarea
          className="w-full rounded border p-2 text-xs"
          value={currentToken}
          onChange={(e) => setCurrentToken(e.target.value)}
          rows={3}
          placeholder="Current device FCM token"
        />
        {result && (
          <pre className="whitespace-pre-wrap rounded bg-black/10 p-2 text-xs">
            {result}
          </pre>
        )}
      </div>
    </div>
  );
}
