"use client";

import { useEffect, useMemo, useState } from "react";
import { Bell, X } from "lucide-react";
import { useUIStore } from "@/lib/store/ui-store";

const realtimeMessages = [
  "Qubba Couture Preview Live",
  "Exclusive Runway Capsule Released",
  "VIP Early Access Enabled",
];

export function LiveUpdatesPanel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const notifications = useUIStore((s) => s.notifications);
  const isOpen = useUIStore((s) => s.isUpdatesPanelOpen);
  const closePanel = useUIStore((s) => s.closeUpdatesPanel);
  const addNotification = useUIStore((s) => s.addNotification);

  const visible = useMemo(() => notifications.slice(0, 5), [notifications]);

  useEffect(() => {
    const ticker = setInterval(() => {
      setActiveIndex((prev) => (visible.length ? (prev + 1) % visible.length : 0));
    }, 3500);

    const realtime = setInterval(() => {
      const random = realtimeMessages[Math.floor(Math.random() * realtimeMessages.length)];
      addNotification(random);
    }, 14000);

    return () => {
      clearInterval(ticker);
      clearInterval(realtime);
    };
  }, [addNotification, visible.length]);

  if (!isOpen) return null;

  return (
    <aside className="glass fixed right-4 top-24 z-40 w-72 rounded-2xl p-4 md:right-10">
      <div className="mb-3 flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm font-medium text-[#F7F4EE]">
          <Bell size={15} className="text-[#C9A84C]" /> Live Updates
        </p>
        <button aria-label="Close updates" onClick={closePanel} className="text-white/70 hover:text-[#C9A84C]">
          <X size={15} />
        </button>
      </div>
      <div className="relative h-16 overflow-hidden">
        <div style={{ transform: `translateY(-${activeIndex * 64}px)` }} className="transition-transform duration-700 ease-out">
          {visible.map((item) => (
            <div key={item.id} className="flex h-16 items-center text-sm text-white/80">
              {item.message}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
