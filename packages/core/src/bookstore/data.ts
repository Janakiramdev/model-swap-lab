export const TODAY = "2026-12-15";

export type Book = { id: string; title: string; author: string; genre: string; price: number; inStock: boolean; format: "paperback" | "hardcover" | "ebook" };

export const BOOKS: Book[] = [
  { id: "B01", title: "The Quiet Orbit", author: "Lena Marsh", genre: "science fiction", price: 18.99, inStock: true, format: "paperback" },
  { id: "B02", title: "Salt and Timber", author: "Owen Hale", genre: "historical fiction", price: 24.5, inStock: false, format: "hardcover" },
  { id: "B03", title: "Small Kitchens", author: "Priya Nair", genre: "cooking", price: 29.0, inStock: true, format: "hardcover" },
  { id: "B04", title: "Patterns of Rain", author: "Lena Marsh", genre: "poetry", price: 12.0, inStock: true, format: "paperback" },
  { id: "B05", title: "The Debugging Mind", author: "Sam Okafor", genre: "technology", price: 9.99, inStock: true, format: "ebook" },
  { id: "B06", title: "Northbound", author: "Clara Voss", genre: "travel", price: 16.75, inStock: false, format: "paperback" },
];

export type Order = {
  id: string;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  orderDate: string;
  deliveredDate?: string;
  items: string[]; // book IDs
};

export const ORDERS: Order[] = [
  { id: "BK-1001", status: "delivered", orderDate: "2026-11-25", deliveredDate: "2026-12-01", items: ["B01"] },
  { id: "BK-1002", status: "delivered", orderDate: "2026-10-14", deliveredDate: "2026-10-20", items: ["B03"] },
  { id: "BK-1003", status: "shipped", orderDate: "2026-12-10", items: ["B04"] },
  { id: "BK-1004", status: "processing", orderDate: "2026-12-14", items: ["B02"] },
  { id: "BK-1005", status: "delivered", orderDate: "2026-11-15", deliveredDate: "2026-11-20", items: ["B01", "B05"] },
];

export const RETURN_POLICY = {
  windowDays: 30,
  windowStarts: "delivery date",
  conditions: "Physical books must be unused, or damaged on arrival.",
  notReturnable: ["ebooks"],
  refundMethod: "original payment method",
};