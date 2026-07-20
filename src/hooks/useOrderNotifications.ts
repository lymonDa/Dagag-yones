import { useEffect, useRef, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

interface NewOrderData {
  id: string;
  customer_name: string;
  total: number;
  created_at: string;
}

interface UseOrderNotificationsOptions {
  onNewOrder: (order: NewOrderData) => void;
}

function playNotificationSound() {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const notes = [523.25, 659.25, 783.99];
    const duration = 0.12;

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      const startTime = ctx.currentTime + i * duration;
      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration * 1.5);
      osc.start(startTime);
      osc.stop(startTime + duration * 1.5);
    });

    setTimeout(() => ctx.close(), 1500);
  } catch {
    // Silently fail — audio is a nice-to-have
  }
}

export function useOrderNotifications({ onNewOrder }: UseOrderNotificationsOptions) {
  const onNewOrderRef = useRef(onNewOrder);
  onNewOrderRef.current = onNewOrder;

  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  const subscribe = useCallback(() => {
    if (channelRef.current) return;

    const channel = supabase
      .channel('admin-orders-realtime')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'orders',
        },
        (payload: any) => {
          const newOrder: NewOrderData = {
            id: payload.new.id,
            customer_name: payload.new.customer_name,
            total: payload.new.total,
            created_at: payload.new.created_at,
          };
          playNotificationSound();
          onNewOrderRef.current(newOrder);
        }
      )
      .subscribe();

    channelRef.current = channel;
  }, []);

  const unsubscribe = useCallback(() => {
    if (channelRef.current) {
      supabase.removeChannel(channelRef.current);
      channelRef.current = null;
    }
  }, []);

  useEffect(() => {
    subscribe();
    return () => unsubscribe();
  }, [subscribe, unsubscribe]);

  return { subscribe, unsubscribe };
}

export type { NewOrderData };