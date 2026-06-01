export type Product = {
  id: string;
  name: string;
  category: string;
  collection: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
};

export type Collection = {
  id: string;
  name: string;
  description: string;
  heroLabel: string;
};

export type NotificationItem = {
  id: string;
  message: string;
  createdAt: string;
};
