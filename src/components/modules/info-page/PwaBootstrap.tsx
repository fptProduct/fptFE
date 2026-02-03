"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { bootPwaAndFcm } from "@/lib/pwa-boot";
import { MessageTopicActions } from "@/services/message-topic/actions";
import { SubscribeGlowaveRequest } from "@/services/message-topic/types";

interface PwaBootstrapProps {
  /**
   * Topic to subscribe to (defaults to "news")
   */
  topic?: string;
  /**
   * Whether to show loading/error states (defaults to false for silent operation)
   */
  showStatus?: boolean;
}

/**
 * PwaBootstrap Component
 *
 * Automatically initializes PWA and FCM when mounted.
 * Add this component to any page that needs PWA functionality.
 *
 * @example
 * ```tsx
 * // In your app page
 * import PwaBootstrap from '@/components/PwaBootstrap';
 *
 * export default function AppPage() {
 *   return (
 *     <>
 *       <PwaBootstrap topic="news" />
 *       <YourPageContent />
 *     </>
 *   );
 * }
 * ```
 */
export default function PwaBootstrap({ topic = "news" }: PwaBootstrapProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const initPwa = async () => {
      setStatus("loading");
      try {
        const fcmToken = await bootPwaAndFcm(topic);
        console.log("🚀 ~ initPwa ~ fcmToken:", fcmToken);
        if (fcmToken) {
          setToken(fcmToken);
          setStatus("success");
        } else {
          setStatus("error");
        }
      } catch (error) {
        console.error("[PwaBootstrap] Initialization failed:", error);
        setStatus("error");
      }
    };

    initPwa();
  }, [topic]);

  // Show status if requested
  return (
    <div className="">
      <button
        type="button"
        style={{ backgroundColor: "green", color: "white" }}
        onClick={async () => {
          const dataRequest: SubscribeGlowaveRequest = {
            fcmToken: token as string,
            glowaveId: topic as string,
          };

          await MessageTopicActions.SubscribeGlowave(dataRequest)
            .then(() => {
              toast.success("Topic subscribed");
            })
            .catch(() => {
              toast.error("Failed to subscribe to topic");
            });
        }}
      >
        Subscribe to topic: {topic}
      </button>
      <div
        style={{
          wordBreak: "break-all",
          backgroundColor: "red",
          color: "white",
        }}
      >
        {token}
      </div>
      {status === "loading" && (
        <div className="rounded-lg bg-blue-500 px-4 py-2 text-white shadow-lg">
          Initializing PWA...
        </div>
      )}
      {status === "success" && token && (
        <div className="rounded-lg bg-green-500 px-4 py-2 text-white shadow-lg">
          ✓ PWA Ready
        </div>
      )}
      {status === "error" && (
        <div className="rounded-lg bg-red-500 px-4 py-2 text-white shadow-lg">
          PWA initialization failed
        </div>
      )}
    </div>
  );
}
