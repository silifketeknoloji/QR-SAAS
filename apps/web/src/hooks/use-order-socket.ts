'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/stores/auth.store';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export function useOrderSocket(handlers?: {
  onNewOrder?: (order: any) => void;
  onStatusChanged?: (order: any) => void;
}): React.RefObject<Socket | null> {
  const socketRef = useRef<Socket | null>(null);
  const { tenant } = useAuthStore();

  useEffect(() => {
    if (!tenant?.id) return;

    const socket = io(`${API_URL}/orders`, { transports: ['websocket'] });
    socketRef.current = socket;

    socket.on('connect', () => {
      socket.emit('join-tenant', { tenantId: tenant.id });
    });

    if (handlers?.onNewOrder) {
      socket.on('new-order', handlers.onNewOrder);
    }
    if (handlers?.onStatusChanged) {
      socket.on('order-status-changed', handlers.onStatusChanged);
    }

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [tenant?.id, handlers?.onNewOrder, handlers?.onStatusChanged]);

  return socketRef;
}
