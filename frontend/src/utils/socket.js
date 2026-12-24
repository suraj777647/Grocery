import { io } from "socket.io-client";

export const createSocket = () => {
  return io(import.meta.env.VITE_BACKEND_URL, {
    withCredentials: true,
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1500,
    transports: ["websocket", "polling"],
  });
};
