import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { getAccessToken, refreshSession } from '../api/client.js';

const FALLBACK_POLL_MS = 30_000;

/**
 * Calls `onChange` whenever tables change at this restaurant. Reconnects by
 * itself, catches up after a gap, and polls while the socket is down.
 */
export function useTableUpdates(restaurantId, onChange) {
  const [live, setLive] = useState(false);
  const callback = useRef(onChange);
  callback.current = onChange;

  useEffect(() => {
    const socket = io({ auth: (done) => done({ token: getAccessToken() }) });

    socket.on('connect', () => {
      setLive(true);
      socket.emit('restaurant:watch', restaurantId);
      callback.current(); // anything missed while disconnected
    });
    socket.on('disconnect', () => setLive(false));
    socket.on('tables:changed', () => callback.current());
    socket.on('connect_error', (error) => {
      setLive(false);
      // A refused connection does not retry on its own: get a fresh token first.
      if (error.message === 'unauthorized') refreshSession().then(() => socket.connect()).catch(() => {});
    });

    const poll = setInterval(() => !socket.connected && callback.current(), FALLBACK_POLL_MS);
    return () => {
      clearInterval(poll);
      socket.disconnect();
    };
  }, [restaurantId]);

  return live;
}
