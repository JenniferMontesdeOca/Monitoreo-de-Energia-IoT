import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

export function useSocket(token, handlers = {}) {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);

  const authEnabled =
    (import.meta.env.VITE_SOCKET_AUTH_ENABLED ||
      import.meta.env.VITE_AUTH_ENABLED ||
      'false') === 'true';

  useEffect(() => {
    if (authEnabled && !token) return;

    const socket = io(import.meta.env.VITE_SOCKET_URL, {
      transports: ['websocket'],
      auth: authEnabled ? { token } : {},
    });

    socketRef.current = socket;

    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));

    if (handlers.onNewMetric) {
      socket.on('new-metric', handlers.onNewMetric);
    }

    if (handlers.onCriticalAlert) {
      socket.on('critical-alert', handlers.onCriticalAlert);
    }

    return () => {
      socket.disconnect();
    };
  }, [token, authEnabled]);

  return { isConnected, socket: socketRef.current };
}