// Sample data. Replace with your Neon database later.
export type Product = { id: number; name: string; category: string; price: number; icon: string };

export const products: Product[] = [
  { id: 1, name: "Tailor’s scissors, 9 inch", category: "Cutting", price: 2450, icon: "✂️" },
  { id: 2, name: "Measuring tape", category: "Measuring", price: 250, icon: "📏" },
  { id: 3, name: "Pattern ruler set", category: "Measuring", price: 1850, icon: "📐" },
  { id: 4, name: "Polyester thread, 12 colours", category: "Sewing", price: 980, icon: "🧵" },
  { id: 5, name: "Dressmaker pins, box", category: "Sewing", price: 420, icon: "📌" },
  { id: 6, name: "Hand needle pack", category: "Sewing", price: 300, icon: "🪡" },
  { id: 7, name: "Fashion sketchbook, A4", category: "Sketching", price: 1200, icon: "📓" },
  { id: 8, name: "Illustration pencils", category: "Sketching", price: 850, icon: "✏️" },
];

export const starterKit: Product = {
  id: 100, name: "First-year starter kit", category: "Kits", price: 5200, icon: "🧰",
};
