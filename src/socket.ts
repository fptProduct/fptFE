import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

// Connection initialization
export const initSocket = (): Socket => {
  if (!socket) {
    socket = io(import.meta.env.VITE_SOCKET_URL);
  }
  return socket;
};

// Function to get the current socket instance
export const getSocket = (): Socket | null => socket;

// Disconnect socket
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
