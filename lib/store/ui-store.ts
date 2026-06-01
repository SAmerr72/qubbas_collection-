"use client";

import { create } from "zustand";
import { defaultNotifications } from "@/lib/data/site-content";
import { NotificationItem } from "@/lib/types";

type UIState = {
  notifications: NotificationItem[];
  isUpdatesPanelOpen: boolean;
  wishlist: string[];
  cart: Record<string, number>;
  closeUpdatesPanel: () => void;
  openUpdatesPanel: () => void;
  addNotification: (message: string) => void;
  toggleWishlist: (productId: string) => void;
  updateCart: (productId: string, quantity: number) => void;
};

export const useUIStore = create<UIState>((set) => ({
  notifications: defaultNotifications,
  isUpdatesPanelOpen: true,
  wishlist: [],
  cart: {},
  closeUpdatesPanel: () => set({ isUpdatesPanelOpen: false }),
  openUpdatesPanel: () => set({ isUpdatesPanelOpen: true }),
  addNotification: (message) =>
    set((state) => ({
      notifications: [
        { id: crypto.randomUUID(), message, createdAt: new Date().toISOString() },
        ...state.notifications,
      ].slice(0, 10),
    })),
  toggleWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    })),
  updateCart: (productId, quantity) =>
    set((state) => ({
      cart: {
        ...state.cart,
        [productId]: Math.max(0, quantity),
      },
    })),
}));
